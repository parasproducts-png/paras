import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { generateId, mutateDb } from "@/lib/db";
import { notifyOwnerOfEnquiry } from "@/lib/notify";

const enquirySchema = z.object({
  type: z.enum(["quote", "ink-kitchen", "general"]).default("quote"),
  name: z.string().trim().min(2, "Name is required").max(120),
  company: z.string().trim().min(2, "Company name is required").max(160),
  email: z.string().trim().email("Valid email is required").max(160),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  city: z.string().trim().max(80).optional(),
  productId: z.string().trim().max(80).optional(),
  productName: z.string().trim().max(180).optional(),
  productSku: z.string().trim().max(80).optional(),
  quantity: z.string().trim().max(100).optional(),
  indicativeMrpShown: z.string().trim().max(100).optional(),
  shadeRef: z.string().trim().max(100).optional(),
  shadeHex: z.string().trim().max(20).optional(),
  substrate: z.string().trim().max(120).optional(),
  finishType: z.string().trim().max(80).optional(),
  message: z.string().trim().min(4, "Please provide a brief requirement").max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry details" },
        { status: 400 }
      );
    }

    const { entry, settings } = await mutateDb((db) => {
      const created = {
        id: generateId("enq"),
        ...parsed.data,
        status: "New" as const,
        createdAt: new Date().toISOString(),
      };
      db.enquiries.unshift(created);
      return { entry: created, settings: db.settings };
    });

    const notify = await notifyOwnerOfEnquiry(entry, settings);

    return NextResponse.json(
      {
        ok: true,
        id: entry.id,
        whatsappUrl: notify.whatsappUrl,
        notified: {
          openwa: notify.openwaSent,
          email: notify.emailSent,
          webhook: notify.webhookSent,
        },
        message: "Your enquiry has been logged successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to process enquiry." }, { status: 500 });
  }
}
