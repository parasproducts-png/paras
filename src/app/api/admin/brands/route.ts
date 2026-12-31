import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/db";
import { slugify } from "@/lib/utils";

const brandSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(120),
  origin: z.string().trim().default("India"),
  tagline: z.string().trim().min(2).max(180),
  description: z.string().trim().min(2).max(1000),
  specialties: z.array(z.string().trim()).default([]),
  website: z.string().trim().optional(),
  monogram: z.string().trim().min(1).max(3),
  accentColor: z.string().trim().default("#C8A24D"),
  featured: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = brandSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand partner data" }, { status: 400 });

  const created = await mutateDb((db) => {
    const item = {
      id: generateId("br"),
      slug: slugify(parsed.data.name),
      ...parsed.data,
    };
    db.brands.push(item);
    return item;
  });
  revalidatePath("/", "layout");
  revalidatePath("/partners");
  return NextResponse.json({ ok: true, brand: created }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const id = String(body.id || "").trim();
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const parsed = brandSchema.partial().safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand partner data" }, { status: 400 });

  const updated = await mutateDb((db) => {
    const idx = db.brands.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    const prev = db.brands[idx];
    db.brands[idx] = {
      ...prev,
      ...parsed.data,
      id: prev.id,
      slug: prev.slug,
    };
    return db.brands[idx];
  });
  if (!updated) return NextResponse.json({ error: "Brand not found" }, { status: 404 });
  revalidatePath("/", "layout");
  revalidatePath("/partners");
  return NextResponse.json({ ok: true, brand: updated });
}

export async function DELETE(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await mutateDb((db) => {
    db.brands = db.brands.filter((b) => b.id !== id);
  });
  revalidatePath("/", "layout");
  revalidatePath("/partners");
  return NextResponse.json({ ok: true });
}
