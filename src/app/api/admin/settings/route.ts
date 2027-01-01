import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { mutateDb } from "@/lib/db";

export async function PATCH(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const parsedYear =
      body.foundedYear !== undefined && Number.isFinite(Number(body.foundedYear))
        ? Number(body.foundedYear)
        : undefined;
    const updated = await mutateDb((db) => {
      db.settings = {
        ...db.settings,
        ...(body.companyName !== undefined ? { companyName: String(body.companyName) } : {}),
        ...(body.tagline !== undefined ? { tagline: String(body.tagline) } : {}),
        ...(body.email !== undefined ? { email: String(body.email) } : {}),
        ...(body.phoneDisplay !== undefined ? { phoneDisplay: String(body.phoneDisplay) } : {}),
        ...(body.phoneRaw !== undefined ? { phoneRaw: String(body.phoneRaw) } : {}),
        ...(body.whatsappNumber !== undefined ? { whatsappNumber: String(body.whatsappNumber) } : {}),
        ...(body.addressLine1 !== undefined ? { addressLine1: String(body.addressLine1) } : {}),
        ...(body.addressLine2 !== undefined ? { addressLine2: String(body.addressLine2) } : {}),
        ...(body.cityStatePin !== undefined ? { cityStatePin: String(body.cityStatePin) } : {}),
        ...(body.businessHours !== undefined ? { businessHours: String(body.businessHours) } : {}),
        ...(body.gstNumber !== undefined ? { gstNumber: String(body.gstNumber) } : {}),
        ...(body.gstNote !== undefined ? { gstNote: String(body.gstNote) } : {}),
        ...(parsedYear !== undefined ? { foundedYear: parsedYear } : {}),
        ...(body.yearsExperienceLabel !== undefined ? { yearsExperienceLabel: String(body.yearsExperienceLabel) } : {}),
        ...(body.inkKitchen ? { inkKitchen: { ...db.settings.inkKitchen, ...body.inkKitchen } } : {}),
      };
      return db.settings;
    });
    revalidatePath("/", "layout");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/products");
    revalidatePath("/ink-kitchen");
    return NextResponse.json({ ok: true, settings: updated });
  } catch {
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
