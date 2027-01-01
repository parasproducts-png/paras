import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  revalidatePath("/", "layout");
  revalidatePath("/products");
  revalidatePath("/about");
  revalidatePath("/partners");
  revalidatePath("/resources");
  revalidatePath("/events");
  revalidatePath("/contact");
  revalidatePath("/ink-kitchen");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/llms-full.txt");

  return NextResponse.json({
    ok: true,
    publishedAt: new Date().toISOString(),
    message: "All live site pages revalidated and published.",
  });
}
