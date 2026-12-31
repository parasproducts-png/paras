import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { mutateDb } from "@/lib/db";
import { slugify } from "@/lib/utils";

const patchSchema = z.object({
  name: z.string().trim().min(2).max(200).optional(),
  slug: z.string().trim().optional(),
  sku: z.string().trim().min(2).max(80).optional(),
  categorySlug: z.string().trim().min(1).optional(),
  subCategory: z.string().trim().max(120).nullable().optional(),
  brandSlug: z.string().trim().min(1).optional(),
  shortDescription: z.string().trim().min(2).max(400).optional(),
  description: z.string().trim().min(2).max(4000).optional(),
  image: z.string().trim().min(1).optional(),
  indicativeMrp: z.number().nonnegative().nullable().optional(),
  mrpUnit: z.string().trim().min(1).max(60).optional(),
  showMrp: z.boolean().optional(),
  mrpNote: z.string().trim().max(300).optional(),
  packSizes: z.array(z.string().trim().min(1)).optional(),
  substrates: z.array(z.string().trim().min(1)).optional(),
  applications: z.array(z.string().trim().min(1)).optional(),
  features: z.array(z.string().trim().min(1)).optional(),
  specs: z.array(z.object({ label: z.string().trim().min(1), value: z.string().trim().min(1) })).optional(),
  leadTime: z.string().trim().optional(),
  featured: z.boolean().optional(),
  inStock: z.boolean().optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
});

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid update" }, { status: 400 });
    }

    const updated = await mutateDb((db) => {
      const idx = db.products.findIndex((p) => p.id === id);
      if (idx === -1) return null;
      const existing = db.products[idx];
      const nextSlug = parsed.data.slug ? slugify(parsed.data.slug) : existing.slug;
      const nextSub =
        "subCategory" in parsed.data
          ? parsed.data.subCategory?.trim() || undefined
          : existing.subCategory;
      db.products[idx] = {
        ...existing,
        ...parsed.data,
        subCategory: nextSub,
        slug: nextSlug || existing.slug,
        updatedAt: new Date().toISOString(),
      };
      return db.products[idx];
    });

    if (!updated) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    revalidatePath("/", "layout");
    revalidatePath("/products");
    revalidatePath(`/products/${updated.slug}`);
    return NextResponse.json({ ok: true, product: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const deleted = await mutateDb((db) => {
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    return db.products.length < before;
  });

  if (!deleted) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  revalidatePath("/", "layout");
  revalidatePath("/products");
  return NextResponse.json({ ok: true });
}
