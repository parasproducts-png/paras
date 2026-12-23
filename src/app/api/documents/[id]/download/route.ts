import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { readDb, UPLOADS_DIR } from "@/lib/db";
import { buildBrandedPdf } from "@/lib/pdf";
import { formatINR } from "@/lib/utils";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const db = await readDb();
    const doc = db.documents.find((d) => d.id === id);

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // If an uploaded file exists on disk, serve it directly
    if (doc.uploadedFileName) {
      const safeName = path.basename(doc.uploadedFileName);
      const filePath = path.join(UPLOADS_DIR, safeName);
      try {
        const bytes = await fs.readFile(filePath);
        const ext = path.extname(safeName).toLowerCase();
        const contentType =
          ext === ".pdf"
            ? "application/pdf"
            : ext === ".png"
            ? "image/png"
            : ext === ".jpg" || ext === ".jpeg"
            ? "image/jpeg"
            : "application/octet-stream";

        return new NextResponse(new Uint8Array(bytes), {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Content-Disposition": `attachment; filename="${safeName}"`,
            "Cache-Control": "public, max-age=3600",
          },
        });
      } catch {
        // Fallback to generated PDF if file missing on disk
      }
    }

    // Generate clean branded PDF on the fly
    const linkedProduct = doc.productId
      ? db.products.find((p) => p.id === doc.productId)
      : undefined;

    const sections: { heading: string; lines: string[]; keyValues?: [string, string][] }[] = [
      {
        heading: "Document Overview",
        lines: [doc.description],
        keyValues: [
          ["Document Code", doc.code],
          ["Document Type", doc.type],
          ["Last Updated", doc.updatedAt],
          ["Supplier", db.settings.companyName],
        ],
      },
    ];

    if (linkedProduct) {
      const brand = db.brands.find((b) => b.slug === linkedProduct.brandSlug);
      const category = db.categories.find((c) => c.slug === linkedProduct.categorySlug);
      sections.push({
        heading: `Product Summary — ${linkedProduct.sku}`,
        lines: [linkedProduct.description],
        keyValues: [
          ["Product Name", linkedProduct.name],
          ["SKU Code", linkedProduct.sku],
          ["Category", category?.name || linkedProduct.categorySlug],
          ["Authorised Brand", brand?.name || linkedProduct.brandSlug],
          [
            "Indicative MRP",
            linkedProduct.showMrp && linkedProduct.indicativeMrp !== null
              ? `${formatINR(linkedProduct.indicativeMrp)} ${linkedProduct.mrpUnit} (Rough estimate, excl. GST)`
              : "Price on Request (Custom B2B Quote)",
          ],
          ["Dispatch / Lead Time", linkedProduct.leadTime],
          ["Pack Sizes", linkedProduct.packSizes.join(", ")],
        ],
      });

      if (linkedProduct.specs.length > 0) {
        sections.push({
          heading: "Technical Specifications",
          lines: [],
          keyValues: linkedProduct.specs.map((s) => [s.label, s.value]),
        });
      }

      sections.push({
        heading: "Key Features & Recommended Applications",
        lines: [
          ...linkedProduct.features.map((f) => `- ${f}`),
          `Substrates: ${linkedProduct.substrates.join(", ")}`,
          `Applications: ${linkedProduct.applications.join(", ")}`,
        ],
      });
    } else if (doc.type === "Catalogue") {
      sections.push({
        heading: "Active Product Portfolio",
        lines: ["Complete snapshot of featured and standard industrial printing products supplied by Paras Products."],
        keyValues: db.products.map((p) => [
          `${p.sku}  ${p.name.slice(0, 26)}`,
          p.showMrp && p.indicativeMrp !== null
            ? `Indicative: ${formatINR(p.indicativeMrp)} ${p.mrpUnit}`
            : "Price on Request",
        ]),
      });
    } else {
      sections.push({
        heading: "Paras Ink Kitchen & Matching Centre",
        lines: [
          db.settings.inkKitchen.subheadline,
          `Turnaround: ${db.settings.inkKitchen.turnaroundLabel} | Tolerance: ${db.settings.inkKitchen.deltaETarget} | Batch Size: ${db.settings.inkKitchen.minBatchLabel}`,
          ...db.settings.inkKitchen.capabilities.map((c) => `- ${c.title}: ${c.description}`),
        ],
      });
    }

    sections.push({
      heading: "Commercial Quotation & Technical Support",
      lines: [
        db.settings.gstNote,
        `Request formal B2B quotations, bulk drum contracts, or physical lab drawdowns via ${db.settings.email} or call ${db.settings.phoneDisplay}.`,
      ],
    });

    const pdfBytes = buildBrandedPdf({
      title: doc.title,
      subtitle: `${db.settings.companyName} — ${db.settings.tagline}`,
      docCode: doc.code,
      email: db.settings.email,
      phone: db.settings.phoneDisplay,
      sections,
    });

    const downloadFilename = `${doc.code.replace(/[^A-Za-z0-9-_]/g, "_")}.pdf`;
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${downloadFilename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to download document" }, { status: 500 });
  }
}
