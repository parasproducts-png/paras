import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { verifyAdminRequest } from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/db";
import { slugify } from "@/lib/utils";

const eventSchema = z.object({
  title: z.string().trim().min(2).max(160),
  dateLabel: z.string().trim().min(2).max(100),
  startDate: z.string().trim().min(4).max(30),
  endDate: z.string().trim().min(4).max(30),
  venue: z.string().trim().min(2).max(160),
  city: z.string().trim().min(2).max(100),
  booth: z.string().trim().max(120).optional(),
  category: z.string().trim().default("Exhibition"),
  description: z.string().trim().min(4).max(1500),
  status: z.enum(["Upcoming", "Ongoing", "Past"]).default("Upcoming"),
});

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = eventSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid event data" }, { status: 400 });

  const created = await mutateDb((db) => {
    const item = {
      id: generateId("evt"),
      slug: slugify(parsed.data.title),
      ...parsed.data,
    };
    db.events.push(item);
    return item;
  });
  revalidatePath("/", "layout");
  revalidatePath("/events");
  return NextResponse.json({ ok: true, event: created }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await mutateDb((db) => {
    db.events = db.events.filter((e) => e.id !== id);
  });
  revalidatePath("/", "layout");
  revalidatePath("/events");
  return NextResponse.json({ ok: true });
}
