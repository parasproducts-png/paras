import dns from "node:dns";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { attachDatabasePool } from "@vercel/functions";
import pg, { type Pool, type PoolClient } from "pg";
import { initialDatabase } from "./seed";
import type {
  BrandPartner,
  Category,
  Database,
  Enquiry,
  IndustryEvent,
  Product,
  ProductSpec,
  SiteSettings,
  TechnicalDocument,
} from "./types";

const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.NETLIFY
);

const BUNDLED_DATA_DIR = path.join(process.cwd(), "data");
const BUNDLED_DB_PATH = path.join(BUNDLED_DATA_DIR, "db.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "parasink-data");

const DATA_DIR = IS_SERVERLESS ? TMP_DATA_DIR : BUNDLED_DATA_DIR;
const DB_PATH = path.join(DATA_DIR, "db.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

const ADVISORY_LOCK_KEY = 727271;

declare global {
  // eslint-disable-next-line no-var
  var __parasPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __parasPgFallbackPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __parasPgFallbackIp: string | undefined;
  // eslint-disable-next-line no-var
  var __parasPgFallbackUntil: number | undefined;
}

let fileWriteQueue: Promise<void> = Promise.resolve();

function normalizeSslMode(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    if (u.searchParams.get("sslmode") === "require") {
      u.searchParams.set("sslmode", "verify-full");
    }
    return u.toString();
  } catch {
    return rawUrl;
  }
}

function getPool(): Pool | null {
  const raw = process.env.DATABASE_URL;
  if (!raw) return null;

  if (!globalThis.__parasPgPool) {
    const pool = new pg.Pool({
      connectionString: normalizeSslMode(raw),
      ssl: { rejectUnauthorized: true },
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 8_000,
    });
    if (process.env.VERCEL) {
      attachDatabasePool(pool);
    }
    globalThis.__parasPgPool = pool;
  }
  return globalThis.__parasPgPool;
}

const DNS_FALLBACK_CODES = new Set(["ENOTFOUND", "EAI_AGAIN"]);

function isDnsError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  return typeof code === "string" && DNS_FALLBACK_CODES.has(code);
}

async function getFallbackPool(): Promise<Pool | null> {
  const raw = process.env.DATABASE_URL;
  if (!raw) return null;

  const parsed = new URL(normalizeSslMode(raw));
  const originalHost = parsed.hostname;
  const resolver = new dns.promises.Resolver();
  resolver.setServers(["8.8.8.8", "1.1.1.1"]);

  let ip: string | undefined;
  try {
    const addrs = await resolver.resolve4(originalHost);
    ip = addrs[0];
  } catch {
    return null;
  }
  if (!ip) return null;

  if (globalThis.__parasPgFallbackPool && globalThis.__parasPgFallbackIp === ip) {
    globalThis.__parasPgFallbackUntil = Date.now() + 60_000;
    return globalThis.__parasPgFallbackPool;
  }

  if (globalThis.__parasPgFallbackPool) {
    globalThis.__parasPgFallbackPool.end().catch(() => {});
  }

  parsed.hostname = ip;
  // Strip sslmode so pg-connection-string does not override ssl.servername (keeps strict verify-full via SNI)
  parsed.searchParams.delete("sslmode");
  const fallbackPool = new pg.Pool({
    connectionString: parsed.toString(),
    ssl: { rejectUnauthorized: true, servername: originalHost },
    max: 6,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 8_000,
  });
  globalThis.__parasPgFallbackPool = fallbackPool;
  globalThis.__parasPgFallbackIp = ip;
  globalThis.__parasPgFallbackUntil = Date.now() + 60_000;
  return fallbackPool;
}

function getActiveFallbackPool(): Pool | null {
  if (
    globalThis.__parasPgFallbackPool &&
    globalThis.__parasPgFallbackUntil &&
    Date.now() < globalThis.__parasPgFallbackUntil
  ) {
    return globalThis.__parasPgFallbackPool;
  }
  return null;
}

function normalizeWhatsappDigits(raw?: string): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  return digits.length === 10 ? `91${digits}` : digits;
}

function mergeSettings(raw?: Partial<SiteSettings>): SiteSettings {
  const envWhatsapp = normalizeWhatsappDigits(
    process.env.OWNER_WHATSAPP_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  );
  const merged = {
    ...initialDatabase.settings,
    ...(raw ?? {}),
    inkKitchen: {
      ...initialDatabase.settings.inkKitchen,
      ...(raw?.inkKitchen ?? {}),
    },
  };
  return {
    ...merged,
    ...(envWhatsapp ? { whatsappNumber: envWhatsapp } : {}),
  };
}

function mergeWithDefaults(parsed: Partial<Database>): Database {
  return {
    categories: parsed.categories ?? initialDatabase.categories,
    brands: parsed.brands ?? initialDatabase.brands,
    products: parsed.products ?? initialDatabase.products,
    documents: parsed.documents ?? initialDatabase.documents,
    events: parsed.events ?? initialDatabase.events,
    enquiries: parsed.enquiries ?? initialDatabase.enquiries,
    settings: mergeSettings(parsed.settings),
  };
}

function mapCategory(r: Record<string, unknown>): Category {
  return {
    id: String(r.id),
    name: String(r.name),
    slug: String(r.slug),
    shortDescription: String(r.short_description ?? ""),
    description: String(r.description ?? ""),
    image: String(r.image ?? ""),
    icon: String(r.icon ?? "Layers"),
    order: Number(r.sort_order ?? 0),
  };
}

function mapBrand(r: Record<string, unknown>): BrandPartner {
  return {
    id: String(r.id),
    name: String(r.name),
    slug: String(r.slug),
    origin: String(r.origin ?? ""),
    tagline: String(r.tagline ?? ""),
    description: String(r.description ?? ""),
    specialties: Array.isArray(r.specialties) ? (r.specialties as string[]) : [],
    ...(r.website ? { website: String(r.website) } : {}),
    monogram: String(r.monogram ?? ""),
    accentColor: String(r.accent_color ?? ""),
    featured: Boolean(r.featured),
  };
}

function mapProduct(r: Record<string, unknown>): Product {
  return {
    id: String(r.id),
    name: String(r.name),
    slug: String(r.slug),
    sku: String(r.sku),
    categorySlug: String(r.category_slug),
    ...(r.sub_category ? { subCategory: String(r.sub_category) } : {}),
    brandSlug: String(r.brand_slug),
    shortDescription: String(r.short_description ?? ""),
    description: String(r.description ?? ""),
    image: String(r.image ?? ""),
    ...(Array.isArray(r.gallery) ? { gallery: r.gallery as string[] } : {}),
    indicativeMrp:
      r.indicative_mrp === null || r.indicative_mrp === undefined
        ? null
        : Number(r.indicative_mrp),
    mrpUnit: String(r.mrp_unit ?? "per kg"),
    showMrp: Boolean(r.show_mrp),
    ...(r.mrp_note ? { mrpNote: String(r.mrp_note) } : {}),
    packSizes: Array.isArray(r.pack_sizes) ? (r.pack_sizes as string[]) : [],
    substrates: Array.isArray(r.substrates) ? (r.substrates as string[]) : [],
    applications: Array.isArray(r.applications) ? (r.applications as string[]) : [],
    features: Array.isArray(r.features) ? (r.features as string[]) : [],
    specs: Array.isArray(r.specs) ? (r.specs as ProductSpec[]) : [],
    leadTime: String(r.lead_time ?? ""),
    featured: Boolean(r.featured),
    inStock: Boolean(r.in_stock),
    ...(r.seo_title ? { seoTitle: String(r.seo_title) } : {}),
    ...(r.seo_description ? { seoDescription: String(r.seo_description) } : {}),
    updatedAt: String(r.updated_at ?? ""),
  };
}

function mapDocument(r: Record<string, unknown>): TechnicalDocument {
  return {
    id: String(r.id),
    title: String(r.title),
    code: String(r.code),
    type: r.type as TechnicalDocument["type"],
    ...(r.category_slug ? { categorySlug: String(r.category_slug) } : {}),
    ...(r.product_id ? { productId: String(r.product_id) } : {}),
    description: String(r.description ?? ""),
    ...(r.file_url ? { fileUrl: String(r.file_url) } : {}),
    ...(r.uploaded_file_name ? { uploadedFileName: String(r.uploaded_file_name) } : {}),
    fileSizeLabel: String(r.file_size_label ?? ""),
    updatedAt: String(r.updated_at ?? ""),
  };
}

function mapEvent(r: Record<string, unknown>): IndustryEvent {
  return {
    id: String(r.id),
    title: String(r.title),
    slug: String(r.slug),
    dateLabel: String(r.date_label ?? ""),
    startDate: String(r.start_date ?? ""),
    endDate: String(r.end_date ?? ""),
    venue: String(r.venue ?? ""),
    city: String(r.city ?? ""),
    ...(r.booth ? { booth: String(r.booth) } : {}),
    category: String(r.category ?? ""),
    description: String(r.description ?? ""),
    status: (r.status as IndustryEvent["status"]) || "Upcoming",
    ...(r.registration_url ? { registrationUrl: String(r.registration_url) } : {}),
  };
}

function mapEnquiry(r: Record<string, unknown>): Enquiry {
  return {
    id: String(r.id),
    type: (r.type as Enquiry["type"]) || "quote",
    name: String(r.name),
    company: String(r.company ?? ""),
    email: String(r.email),
    phone: String(r.phone),
    ...(r.city ? { city: String(r.city) } : {}),
    ...(r.product_id ? { productId: String(r.product_id) } : {}),
    ...(r.product_name ? { productName: String(r.product_name) } : {}),
    ...(r.product_sku ? { productSku: String(r.product_sku) } : {}),
    ...(r.quantity ? { quantity: String(r.quantity) } : {}),
    ...(r.indicative_mrp_shown ? { indicativeMrpShown: String(r.indicative_mrp_shown) } : {}),
    ...(r.shade_ref ? { shadeRef: String(r.shade_ref) } : {}),
    ...(r.shade_hex ? { shadeHex: String(r.shade_hex) } : {}),
    ...(r.substrate ? { substrate: String(r.substrate) } : {}),
    ...(r.finish_type ? { finishType: String(r.finish_type) } : {}),
    message: String(r.message ?? ""),
    status: (r.status as Enquiry["status"]) || "New",
    createdAt: String(r.created_at ?? ""),
  };
}

async function queryAll(runner: Pool | PoolClient): Promise<Database> {
  const queries = [
    "SELECT id, slug, name, short_description, description, image, icon, sort_order FROM categories ORDER BY sort_order ASC, id ASC",
    "SELECT id, slug, name, origin, tagline, description, specialties, website, monogram, accent_color, featured, sort_order FROM brands ORDER BY sort_order ASC, id ASC",
    `SELECT id, slug, sku, name, category_slug, sub_category, brand_slug, short_description, description,
            image, gallery, indicative_mrp, mrp_unit, show_mrp, mrp_note,
            pack_sizes, substrates, applications, features, specs,
            lead_time, featured, in_stock, seo_title, seo_description, updated_at, sort_order
     FROM products ORDER BY sort_order ASC, id ASC`,
    `SELECT id, title, code, type, category_slug, product_id, description,
            file_url, uploaded_file_name, file_size_label, updated_at, sort_order
     FROM documents ORDER BY sort_order ASC, id ASC`,
    `SELECT id, title, slug, date_label, start_date, end_date, venue, city,
            booth, category, description, status, registration_url, sort_order
     FROM events ORDER BY sort_order ASC, id ASC`,
    `SELECT id, type, name, company, email, phone, city, product_id, product_name, product_sku,
            quantity, indicative_mrp_shown, shade_ref, shade_hex, substrate, finish_type,
            message, status, created_at
     FROM enquiries ORDER BY created_at DESC, id DESC`,
    "SELECT data FROM site_settings WHERE id = 1",
  ] as const;

  const isClient = typeof (runner as PoolClient).release === "function";
  let cats, brands, prods, docs, events, enqs, settings;
  if (isClient) {
    // Run sequentially on a single PoolClient to avoid pg deprecation / transaction interleaving
    cats = await runner.query(queries[0]);
    brands = await runner.query(queries[1]);
    prods = await runner.query(queries[2]);
    docs = await runner.query(queries[3]);
    events = await runner.query(queries[4]);
    enqs = await runner.query(queries[5]);
    settings = await runner.query(queries[6]);
  } else {
    [cats, brands, prods, docs, events, enqs, settings] = await Promise.all(
      queries.map((q) => runner.query(q))
    );
  }

  return {
    categories: cats.rows.map(mapCategory),
    brands: brands.rows.map(mapBrand),
    products: prods.rows.map(mapProduct),
    documents: docs.rows.map(mapDocument),
    events: events.rows.map(mapEvent),
    enquiries: enqs.rows.map(mapEnquiry),
    settings: mergeSettings(settings.rows[0]?.data as Partial<SiteSettings> | undefined),
  };
}

function diffItems<T extends { id: string }>(before: T[], after: T[]) {
  const beforeMap = new Map(before.map((item) => [item.id, JSON.stringify(item)]));
  const afterIds = new Set(after.map((item) => item.id));
  const deleted = before.filter((item) => !afterIds.has(item.id)).map((item) => item.id);
  const upserted: { item: T; idx: number }[] = [];
  after.forEach((item, idx) => {
    const prev = beforeMap.get(item.id);
    if (!prev || prev !== JSON.stringify(item)) {
      upserted.push({ item, idx });
    }
  });
  return { deleted, upserted };
}

async function syncChanges(client: PoolClient, before: Database, after: Database): Promise<void> {
  // Categories
  const catDiff = diffItems(before.categories, after.categories);
  if (catDiff.deleted.length) {
    await client.query("DELETE FROM categories WHERE id = ANY($1::text[])", [catDiff.deleted]);
  }
  for (const { item: c, idx } of catDiff.upserted) {
    await client.query(
      `INSERT INTO categories (id, slug, name, short_description, description, image, icon, sort_order, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
       ON CONFLICT (id) DO UPDATE SET
         slug=EXCLUDED.slug, name=EXCLUDED.name, short_description=EXCLUDED.short_description,
         description=EXCLUDED.description, image=EXCLUDED.image, icon=EXCLUDED.icon,
         sort_order=EXCLUDED.sort_order, updated_at=NOW()`,
      [c.id, c.slug, c.name, c.shortDescription ?? "", c.description ?? "", c.image ?? "", c.icon ?? "Layers", c.order ?? idx + 1]
    );
  }

  // Brands
  const brandDiff = diffItems(before.brands, after.brands);
  if (brandDiff.deleted.length) {
    await client.query("DELETE FROM brands WHERE id = ANY($1::text[])", [brandDiff.deleted]);
  }
  for (const { item: b, idx } of brandDiff.upserted) {
    await client.query(
      `INSERT INTO brands (id, slug, name, origin, tagline, description, specialties, website, monogram, accent_color, featured, sort_order, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9,$10,$11,$12,NOW())
       ON CONFLICT (id) DO UPDATE SET
         slug=EXCLUDED.slug, name=EXCLUDED.name, origin=EXCLUDED.origin, tagline=EXCLUDED.tagline,
         description=EXCLUDED.description, specialties=EXCLUDED.specialties, website=EXCLUDED.website,
         monogram=EXCLUDED.monogram, accent_color=EXCLUDED.accent_color, featured=EXCLUDED.featured,
         sort_order=EXCLUDED.sort_order, updated_at=NOW()`,
      [
        b.id, b.slug, b.name, b.origin ?? "", b.tagline ?? "", b.description ?? "",
        JSON.stringify(b.specialties ?? []), b.website ?? null, b.monogram ?? "", b.accentColor ?? "",
        Boolean(b.featured), idx + 1,
      ]
    );
  }

  // Products
  const prodDiff = diffItems(before.products, after.products);
  if (prodDiff.deleted.length) {
    await client.query("DELETE FROM products WHERE id = ANY($1::text[])", [prodDiff.deleted]);
  }
  for (const { item: p, idx } of prodDiff.upserted) {
    await client.query(
      `INSERT INTO products (
         id, slug, sku, name, category_slug, sub_category, brand_slug, short_description, description,
         image, gallery, indicative_mrp, mrp_unit, show_mrp, mrp_note,
         pack_sizes, substrates, applications, features, specs,
         lead_time, featured, in_stock, seo_title, seo_description, updated_at, sort_order
       ) VALUES (
         $1,$2,$3,$4,$5,$6,$7,$8,$9,
         $10,$11::jsonb,$12,$13,$14,$15,
         $16::jsonb,$17::jsonb,$18::jsonb,$19::jsonb,$20::jsonb,
         $21,$22,$23,$24,$25,$26,$27
       )
       ON CONFLICT (id) DO UPDATE SET
         slug=EXCLUDED.slug, sku=EXCLUDED.sku, name=EXCLUDED.name, category_slug=EXCLUDED.category_slug,
         sub_category=EXCLUDED.sub_category, brand_slug=EXCLUDED.brand_slug,
         short_description=EXCLUDED.short_description, description=EXCLUDED.description,
         image=EXCLUDED.image, gallery=EXCLUDED.gallery, indicative_mrp=EXCLUDED.indicative_mrp,
         mrp_unit=EXCLUDED.mrp_unit, show_mrp=EXCLUDED.show_mrp, mrp_note=EXCLUDED.mrp_note,
         pack_sizes=EXCLUDED.pack_sizes, substrates=EXCLUDED.substrates, applications=EXCLUDED.applications,
         features=EXCLUDED.features, specs=EXCLUDED.specs, lead_time=EXCLUDED.lead_time,
         featured=EXCLUDED.featured, in_stock=EXCLUDED.in_stock, seo_title=EXCLUDED.seo_title,
         seo_description=EXCLUDED.seo_description, updated_at=EXCLUDED.updated_at, sort_order=EXCLUDED.sort_order`,
      [
        p.id, p.slug, p.sku, p.name, p.categorySlug, p.subCategory?.trim() || null, p.brandSlug,
        p.shortDescription ?? "", p.description ?? "", p.image ?? "",
        p.gallery ? JSON.stringify(p.gallery) : null,
        p.indicativeMrp ?? null, p.mrpUnit ?? "per kg", Boolean(p.showMrp), p.mrpNote ?? null,
        JSON.stringify(p.packSizes ?? []), JSON.stringify(p.substrates ?? []),
        JSON.stringify(p.applications ?? []), JSON.stringify(p.features ?? []),
        JSON.stringify(p.specs ?? []), p.leadTime ?? "", Boolean(p.featured), Boolean(p.inStock),
        p.seoTitle ?? null, p.seoDescription ?? null, p.updatedAt ?? new Date().toISOString().slice(0, 10), idx + 1,
      ]
    );
  }

  // Documents
  const docDiff = diffItems(before.documents, after.documents);
  if (docDiff.deleted.length) {
    await client.query("DELETE FROM documents WHERE id = ANY($1::text[])", [docDiff.deleted]);
  }
  for (const { item: d, idx } of docDiff.upserted) {
    await client.query(
      `INSERT INTO documents (id, title, code, type, category_slug, product_id, description, file_url, uploaded_file_name, file_size_label, updated_at, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (id) DO UPDATE SET
         title=EXCLUDED.title, code=EXCLUDED.code, type=EXCLUDED.type, category_slug=EXCLUDED.category_slug,
         product_id=EXCLUDED.product_id, description=EXCLUDED.description, file_url=EXCLUDED.file_url,
         uploaded_file_name=EXCLUDED.uploaded_file_name, file_size_label=EXCLUDED.file_size_label,
         updated_at=EXCLUDED.updated_at, sort_order=EXCLUDED.sort_order`,
      [
        d.id, d.title, d.code, d.type, d.categorySlug ?? null, d.productId ?? null,
        d.description ?? "", d.fileUrl ?? null, d.uploadedFileName ?? null,
        d.fileSizeLabel ?? "", d.updatedAt ?? new Date().toISOString().slice(0, 10), idx + 1,
      ]
    );
  }

  // Events
  const eventDiff = diffItems(before.events, after.events);
  if (eventDiff.deleted.length) {
    await client.query("DELETE FROM events WHERE id = ANY($1::text[])", [eventDiff.deleted]);
  }
  for (const { item: e, idx } of eventDiff.upserted) {
    await client.query(
      `INSERT INTO events (id, title, slug, date_label, start_date, end_date, venue, city, booth, category, description, status, registration_url, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
       ON CONFLICT (id) DO UPDATE SET
         title=EXCLUDED.title, slug=EXCLUDED.slug, date_label=EXCLUDED.date_label, start_date=EXCLUDED.start_date,
         end_date=EXCLUDED.end_date, venue=EXCLUDED.venue, city=EXCLUDED.city, booth=EXCLUDED.booth,
         category=EXCLUDED.category, description=EXCLUDED.description, status=EXCLUDED.status,
         registration_url=EXCLUDED.registration_url, sort_order=EXCLUDED.sort_order`,
      [
        e.id, e.title, e.slug, e.dateLabel ?? "", e.startDate ?? "", e.endDate ?? "",
        e.venue ?? "", e.city ?? "", e.booth ?? null, e.category ?? "",
        e.description ?? "", e.status ?? "Upcoming", e.registrationUrl ?? null, idx + 1,
      ]
    );
  }

  // Enquiries
  const enqDiff = diffItems(before.enquiries, after.enquiries);
  if (enqDiff.deleted.length) {
    await client.query("DELETE FROM enquiries WHERE id = ANY($1::text[])", [enqDiff.deleted]);
  }
  for (const { item: q } of enqDiff.upserted) {
    await client.query(
      `INSERT INTO enquiries (
         id, type, name, company, email, phone, city, product_id, product_name, product_sku,
         quantity, indicative_mrp_shown, shade_ref, shade_hex, substrate, finish_type,
         message, status, created_at
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
       ON CONFLICT (id) DO UPDATE SET
         type=EXCLUDED.type, name=EXCLUDED.name, company=EXCLUDED.company, email=EXCLUDED.email,
         phone=EXCLUDED.phone, city=EXCLUDED.city, product_id=EXCLUDED.product_id,
         product_name=EXCLUDED.product_name, product_sku=EXCLUDED.product_sku, quantity=EXCLUDED.quantity,
         indicative_mrp_shown=EXCLUDED.indicative_mrp_shown, shade_ref=EXCLUDED.shade_ref,
         shade_hex=EXCLUDED.shade_hex, substrate=EXCLUDED.substrate, finish_type=EXCLUDED.finish_type,
         message=EXCLUDED.message, status=EXCLUDED.status, created_at=EXCLUDED.created_at`,
      [
        q.id, q.type ?? "quote", q.name, q.company ?? "", q.email, q.phone,
        q.city ?? null, q.productId ?? null, q.productName ?? null, q.productSku ?? null,
        q.quantity ?? null, q.indicativeMrpShown ?? null, q.shadeRef ?? null, q.shadeHex ?? null,
        q.substrate ?? null, q.finishType ?? null, q.message ?? "", q.status ?? "New",
        q.createdAt ?? new Date().toISOString(),
      ]
    );
  }

  // Settings
  if (JSON.stringify(before.settings) !== JSON.stringify(after.settings)) {
    await client.query(
      `INSERT INTO site_settings (id, data, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET data=EXCLUDED.data, updated_at=NOW()`,
      [JSON.stringify(after.settings)]
    );
  }
}

// Local JSON fallback used ONLY when DATABASE_URL is not configured.
async function readFileDb(): Promise<Database> {
  const candidates =
    DB_PATH === BUNDLED_DB_PATH ? [DB_PATH] : [DB_PATH, BUNDLED_DB_PATH];
  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw) as Partial<Database>;
      return mergeWithDefaults(parsed);
    } catch {
      // Continue to next candidate
    }
  }
  return structuredClone(initialDatabase);
}

async function writeFileDb(db: Database): Promise<void> {
  const targets = IS_SERVERLESS ? [TMP_DATA_DIR] : [DATA_DIR, TMP_DATA_DIR];
  let lastErr: unknown;
  for (const dir of targets) {
    try {
      await fs.mkdir(dir, { recursive: true });
      const targetPath = path.join(dir, "db.json");
      const tempPath = `${targetPath}.${Date.now()}.tmp`;
      await fs.writeFile(tempPath, JSON.stringify(db, null, 2), "utf-8");
      await fs.rename(tempPath, targetPath);
      return;
    } catch (err) {
      lastErr = err;
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code !== "EROFS" && code !== "EACCES" && code !== "EPERM") {
        throw err;
      }
    }
  }
  throw lastErr;
}

const TRANSIENT_DB_CODES = new Set([
  "ENOTFOUND",
  "EAI_AGAIN",
  "ETIMEDOUT",
  "ECONNRESET",
  "ECONNREFUSED",
  "57P01",
  "08006",
]);

function isTransientDbError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  return typeof code === "string" && TRANSIENT_DB_CODES.has(code);
}

export async function readDb(): Promise<Database> {
  const pool = getPool();
  if (!pool) return readFileDb();

  const cachedFallback = getActiveFallbackPool();
  if (cachedFallback) {
    try {
      return await queryAll(cachedFallback);
    } catch {
      globalThis.__parasPgFallbackUntil = 0;
    }
  }

  try {
    return await queryAll(pool);
  } catch (err) {
    if (!isTransientDbError(err)) throw err;

    // Fallback via public DNS when local ISP resolver drops Neon hostnames
    if (isDnsError(err)) {
      const fbPool = await getFallbackPool();
      if (fbPool) {
        try {
          return await queryAll(fbPool);
        } catch {
          // Fall through to brief retry / local snapshot
        }
      }
    }

    // One brief retry for transient DNS/network blips
    try {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return await queryAll(pool);
    } catch (retryErr) {
      const code = (retryErr as { code?: string }).code || "NETWORK_ERROR";
      console.warn(
        `[db] Neon temporarily unreachable (${code}); serving local snapshot.`
      );
      return readFileDb();
    }
  }
}

export async function mutateDb<T>(updater: (db: Database) => T | Promise<T>): Promise<T> {
  const pool = getPool();
  if (!pool) {
    let result!: T;
    const run = async () => {
      const db = await readFileDb();
      result = await updater(db);
      await writeFileDb(db);
    };
    fileWriteQueue = fileWriteQueue.then(run, run);
    await fileWriteQueue;
    return result;
  }

  let client: PoolClient;
  const cachedFallback = getActiveFallbackPool();
  if (cachedFallback) {
    try {
      client = await cachedFallback.connect();
    } catch {
      globalThis.__parasPgFallbackUntil = 0;
      client = await pool.connect();
    }
  } else {
    try {
      client = await pool.connect();
    } catch (err) {
      if (!isDnsError(err)) throw err;
      const fbPool = await getFallbackPool();
      if (!fbPool) throw err;
      client = await fbPool.connect();
    }
  }
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1)", [ADVISORY_LOCK_KEY]);
    const current = await queryAll(client);
    const working = structuredClone(current);
    const result = await updater(working);
    await syncChanges(client, current, working);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}
