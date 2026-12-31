import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/db";
import { slugify } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().trim().min(2).max(200),
  slug: z.string().trim().optional(),
  sku: z.string().trim().min(2).max(80),
  categorySlug: z.string().trim().min(1),
  subCategory: z.string().trim().max(120).nullable().optional(),
  brandSlug: z.string().trim().min(1),
  shortDescription: z.string().trim().min(4).max(400),
  description: z.string().trim().min(4).max(4000),
  image: z.string().trim().min(1),
  indicativeMrp: z.number().nonnegative().nullable().default(null),
  mrpUnit: z.string().trim().min(1).max(60).default("per kg"),
  showMrp: z.boolean().default(false),
  mrpNote: z.string().trim().max(300).optional(),
  packSizes: z.array(z.string().trim().min(1)).default([]),
  substrates: z.array(z.string().trim().min(1)).default([]),
  applications: z.array(z.string().trim().min(1)).default([]),
  features: z.array(z.string().trim().min(1)).default([]),
  specs: z.array(z.object({ label: z.string().trim().min(1), value: z.string().trim().min(1) })).default([]),
  leadTime: z.string().trim().default("2–3 working days"),
  featured: z.boolean().default(false),
  inStock: z.boolean().default(true),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid product data" }, { status: 400 });
    }

    const created = await mutateDb((db) => {
      const baseSlug = slugify(parsed.data.slug || parsed.data.name);
      let uniqueSlug = baseSlug || generateId("prod");
      let count = 1;
      while (db.products.some((p) => p.slug === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${++count}`;
      }
      const product = {
        id: generateId("prod"),
        ...parsed.data,
        subCategory: parsed.data.subCategory?.trim() || undefined,
        slug: uniqueSlug,
        updatedAt: new Date().toISOString(),
      };
      db.products.push(product);
      return product;
    });

    revalidatePath("/", "layout");
    revalidatePath("/products");
    revalidatePath(`/products/${created.slug}`);

    return NextResponse.json({ ok: true, product: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
