import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const { Client } = pg;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)\s*$/);
    if (!m) continue;
    const key = m[1];
    if (process.env[key]) continue;
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  }
}

loadEnvFile(path.resolve(".env"));
loadEnvFile(path.resolve(".env.local"));

// Prefer direct (non-pooled) URL for schema migrations per Neon best practices.
const rawConnectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!rawConnectionString) {
  console.error("Missing DATABASE_URL_UNPOOLED / DATABASE_URL in environment.");
  process.exit(1);
}

const parsedUrl = new URL(rawConnectionString);
if (parsedUrl.searchParams.get("sslmode") === "require") {
  parsedUrl.searchParams.set("sslmode", "verify-full");
}
const connectionString = parsedUrl.toString();

const upsert = process.argv.includes("--upsert");
const schemaSql = fs.readFileSync(path.resolve("db/schema.sql"), "utf8");
const seedData = JSON.parse(fs.readFileSync(path.resolve("data/db.json"), "utf8"));

const client = new Client({
  connectionString,
  ssl: { rejectUnauthorized: true },
});

try {
  await client.connect();
  await client.query("BEGIN");
  await client.query(schemaSql);

  const conflictClause = (updateSet) =>
    upsert ? `ON CONFLICT (id) DO UPDATE SET ${updateSet}` : `ON CONFLICT (id) DO NOTHING`;

  for (let i = 0; i < (seedData.categories || []).length; i++) {
    const c = seedData.categories[i];
    await client.query(
      `INSERT INTO categories (id, slug, name, short_description, description, image, icon, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ${conflictClause("slug=EXCLUDED.slug, name=EXCLUDED.name, short_description=EXCLUDED.short_description, description=EXCLUDED.description, image=EXCLUDED.image, icon=EXCLUDED.icon, sort_order=EXCLUDED.sort_order, updated_at=NOW()")}`,
      [c.id, c.slug, c.name, c.shortDescription ?? "", c.description ?? "", c.image ?? "", c.icon ?? "Layers", c.order ?? i + 1]
    );
  }

  for (let i = 0; i < (seedData.brands || []).length; i++) {
    const b = seedData.brands[i];
    await client.query(
      `INSERT INTO brands (id, slug, name, origin, tagline, description, specialties, website, monogram, accent_color, featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9,$10,$11,$12)
       ${conflictClause("slug=EXCLUDED.slug, name=EXCLUDED.name, origin=EXCLUDED.origin, tagline=EXCLUDED.tagline, description=EXCLUDED.description, specialties=EXCLUDED.specialties, website=EXCLUDED.website, monogram=EXCLUDED.monogram, accent_color=EXCLUDED.accent_color, featured=EXCLUDED.featured, sort_order=EXCLUDED.sort_order, updated_at=NOW()")}`,
      [
        b.id, b.slug, b.name, b.origin ?? "", b.tagline ?? "", b.description ?? "",
        JSON.stringify(b.specialties ?? []), b.website ?? null, b.monogram ?? "", b.accentColor ?? "",
        Boolean(b.featured), i + 1,
      ]
    );
  }

  for (let i = 0; i < (seedData.products || []).length; i++) {
    const p = seedData.products[i];
    await client.query(
      `INSERT INTO products (
         id, slug, sku, name, category_slug, brand_slug, short_description, description,
         image, gallery, indicative_mrp, mrp_unit, show_mrp, mrp_note,
         pack_sizes, substrates, applications, features, specs,
         lead_time, featured, in_stock, seo_title, seo_description, updated_at, sort_order
       ) VALUES (
         $1,$2,$3,$4,$5,$6,$7,$8,
         $9,$10::jsonb,$11,$12,$13,$14,
         $15::jsonb,$16::jsonb,$17::jsonb,$18::jsonb,$19::jsonb,
         $20,$21,$22,$23,$24,$25,$26
       )
       ${conflictClause("slug=EXCLUDED.slug, sku=EXCLUDED.sku, name=EXCLUDED.name, category_slug=EXCLUDED.category_slug, brand_slug=EXCLUDED.brand_slug, short_description=EXCLUDED.short_description, description=EXCLUDED.description, image=EXCLUDED.image, gallery=EXCLUDED.gallery, indicative_mrp=EXCLUDED.indicative_mrp, mrp_unit=EXCLUDED.mrp_unit, show_mrp=EXCLUDED.show_mrp, mrp_note=EXCLUDED.mrp_note, pack_sizes=EXCLUDED.pack_sizes, substrates=EXCLUDED.substrates, applications=EXCLUDED.applications, features=EXCLUDED.features, specs=EXCLUDED.specs, lead_time=EXCLUDED.lead_time, featured=EXCLUDED.featured, in_stock=EXCLUDED.in_stock, seo_title=EXCLUDED.seo_title, seo_description=EXCLUDED.seo_description, updated_at=EXCLUDED.updated_at, sort_order=EXCLUDED.sort_order")}`,
      [
        p.id, p.slug, p.sku, p.name, p.categorySlug, p.brandSlug,
        p.shortDescription ?? "", p.description ?? "", p.image ?? "",
        p.gallery ? JSON.stringify(p.gallery) : null,
        p.indicativeMrp ?? null, p.mrpUnit ?? "per kg", Boolean(p.showMrp), p.mrpNote ?? null,
        JSON.stringify(p.packSizes ?? []), JSON.stringify(p.substrates ?? []),
        JSON.stringify(p.applications ?? []), JSON.stringify(p.features ?? []),
        JSON.stringify(p.specs ?? []), p.leadTime ?? "", Boolean(p.featured), Boolean(p.inStock),
        p.seoTitle ?? null, p.seoDescription ?? null, p.updatedAt ?? new Date().toISOString().slice(0, 10), i + 1,
      ]
    );
  }

  for (let i = 0; i < (seedData.documents || []).length; i++) {
    const d = seedData.documents[i];
    await client.query(
      `INSERT INTO documents (id, title, code, type, category_slug, product_id, description, file_url, uploaded_file_name, file_size_label, updated_at, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ${conflictClause("title=EXCLUDED.title, code=EXCLUDED.code, type=EXCLUDED.type, category_slug=EXCLUDED.category_slug, product_id=EXCLUDED.product_id, description=EXCLUDED.description, file_url=EXCLUDED.file_url, uploaded_file_name=EXCLUDED.uploaded_file_name, file_size_label=EXCLUDED.file_size_label, updated_at=EXCLUDED.updated_at, sort_order=EXCLUDED.sort_order")}`,
      [
        d.id, d.title, d.code, d.type, d.categorySlug ?? null, d.productId ?? null,
        d.description ?? "", d.fileUrl ?? null, d.uploadedFileName ?? null,
        d.fileSizeLabel ?? "", d.updatedAt ?? new Date().toISOString().slice(0, 10), i + 1,
      ]
    );
  }

  for (let i = 0; i < (seedData.events || []).length; i++) {
    const e = seedData.events[i];
    await client.query(
      `INSERT INTO events (id, title, slug, date_label, start_date, end_date, venue, city, booth, category, description, status, registration_url, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
       ${conflictClause("title=EXCLUDED.title, slug=EXCLUDED.slug, date_label=EXCLUDED.date_label, start_date=EXCLUDED.start_date, end_date=EXCLUDED.end_date, venue=EXCLUDED.venue, city=EXCLUDED.city, booth=EXCLUDED.booth, category=EXCLUDED.category, description=EXCLUDED.description, status=EXCLUDED.status, registration_url=EXCLUDED.registration_url, sort_order=EXCLUDED.sort_order")}`,
      [
        e.id, e.title, e.slug, e.dateLabel ?? "", e.startDate ?? "", e.endDate ?? "",
        e.venue ?? "", e.city ?? "", e.booth ?? null, e.category ?? "",
        e.description ?? "", e.status ?? "Upcoming", e.registrationUrl ?? null, i + 1,
      ]
    );
  }

  for (const q of seedData.enquiries || []) {
    await client.query(
      `INSERT INTO enquiries (
         id, type, name, company, email, phone, city, product_id, product_name, product_sku,
         quantity, indicative_mrp_shown, shade_ref, shade_hex, substrate, finish_type,
         message, status, created_at
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
       ${conflictClause("type=EXCLUDED.type, name=EXCLUDED.name, company=EXCLUDED.company, email=EXCLUDED.email, phone=EXCLUDED.phone, city=EXCLUDED.city, product_id=EXCLUDED.product_id, product_name=EXCLUDED.product_name, product_sku=EXCLUDED.product_sku, quantity=EXCLUDED.quantity, indicative_mrp_shown=EXCLUDED.indicative_mrp_shown, shade_ref=EXCLUDED.shade_ref, shade_hex=EXCLUDED.shade_hex, substrate=EXCLUDED.substrate, finish_type=EXCLUDED.finish_type, message=EXCLUDED.message, status=EXCLUDED.status, created_at=EXCLUDED.created_at")}`,
      [
        q.id, q.type ?? "quote", q.name, q.company ?? "", q.email, q.phone,
        q.city ?? null, q.productId ?? null, q.productName ?? null, q.productSku ?? null,
        q.quantity ?? null, q.indicativeMrpShown ?? null, q.shadeRef ?? null, q.shadeHex ?? null,
        q.substrate ?? null, q.finishType ?? null, q.message ?? "", q.status ?? "New",
        q.createdAt ?? new Date().toISOString(),
      ]
    );
  }

  if (seedData.settings) {
    await client.query(
      `INSERT INTO site_settings (id, data, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ${upsert ? "ON CONFLICT (id) DO UPDATE SET data=EXCLUDED.data, updated_at=NOW()" : "ON CONFLICT (id) DO NOTHING"}`,
      [JSON.stringify(seedData.settings)]
    );
  }

  await client.query("COMMIT");

  const counts = await client.query(`
    SELECT
      (SELECT count(*)::int FROM categories) AS categories,
      (SELECT count(*)::int FROM brands) AS brands,
      (SELECT count(*)::int FROM products) AS products,
      (SELECT count(*)::int FROM documents) AS documents,
      (SELECT count(*)::int FROM events) AS events,
      (SELECT count(*)::int FROM enquiries) AS enquiries,
      (SELECT count(*)::int FROM site_settings) AS settings
  `);
  console.log("Migration complete. Row counts:", counts.rows[0]);
} catch (err) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("Migration failed:", err.message);
  process.exit(1);
} finally {
  await client.end().catch(() => {});
}
