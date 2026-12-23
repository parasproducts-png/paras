import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/db";
import { slugify } from "@/lib/utils";

const catSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(2).max(300),
  description: z.string().trim().min(2).max(1500),
  image: z.string().trim().default("/images/cat-offset-inks.jpg"),
  icon: z.string().trim().default("Layers"),
  order: z.number().int().default(10),
});

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = catSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid category data" }, { status: 400 });

  const created = await mutateDb((db) => {
    const item = {
      id: generateId("cat"),
      slug: slugify(parsed.data.name),
      name: parsed.data.name,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      image: parsed.data.image,
      icon: parsed.data.icon,
      order: parsed.data.order,
    };
    db.categories.push(item);
    db.categories.sort((a, b) => a.order - b.order);
    return item;
  });
  return NextResponse.json({ ok: true, category: created }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await mutateDb((db) => {
    db.categories = db.categories.filter((c) => c.id !== id);
  });
  return NextResponse.json({ ok: true });
}
