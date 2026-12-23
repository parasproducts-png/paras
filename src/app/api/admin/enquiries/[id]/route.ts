import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { mutateDb } from "@/lib/db";

const patchSchema = z.object({
  status: z.enum(["New", "Quoted", "In Progress", "Closed"]),
});

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid status" }, { status: 400 });

  const updated = await mutateDb((db) => {
    const item = db.enquiries.find((e) => e.id === id);
    if (!item) return null;
    item.status = parsed.data.status;
    return item;
  });

  if (!updated) return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  return NextResponse.json({ ok: true, enquiry: updated });
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  await mutateDb((db) => {
    db.enquiries = db.enquiries.filter((e) => e.id !== id);
  });
  return NextResponse.json({ ok: true });
}
