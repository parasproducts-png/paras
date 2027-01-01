import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/db";

const docSchema = z.object({
  title: z.string().trim().min(2).max(200),
  code: z.string().trim().min(2).max(60),
  type: z.enum(["Catalogue", "TDS", "MSDS", "Brochure", "Guide"]),
  categorySlug: z.string().trim().optional(),
  productId: z.string().trim().optional(),
  description: z.string().trim().min(2).max(1000),
  fileUrl: z.string().trim().optional(),
  uploadedFileName: z.string().trim().optional(),
  fileSizeLabel: z.string().trim().default("Generated PDF"),
});

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = docSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid document data" }, { status: 400 });

  const created = await mutateDb((db) => {
    const item = {
      id: generateId("doc"),
      ...parsed.data,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    db.documents.push(item);
    return item;
  });
  revalidatePath("/", "layout");
  revalidatePath("/resources");
  return NextResponse.json({ ok: true, document: created }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await mutateDb((db) => {
    db.documents = db.documents.filter((d) => d.id !== id);
  });
  revalidatePath("/", "layout");
  revalidatePath("/resources");
  return NextResponse.json({ ok: true });
}
