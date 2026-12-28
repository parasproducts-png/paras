import { readDb } from "@/lib/db";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/seo";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await readDb();
  const baseUrl = getSiteUrl();
  const { settings, categories, brands, products, documents, events } = db;

  const lines: string[] = [
    `# ${settings.companyName} — Full Product & Technical Reference`,
    "",
    `> ${settings.tagline}`,
    "",
    `- Canonical Website: ${baseUrl}`,
    `- Founded: ${settings.foundedYear} (${settings.yearsExperienceLabel} years in printing and industrial materials)`,
    `- Primary Market: India (B2B commercial printers, packaging converters, label printers, publication houses)`,
    `- Pricing Policy: ${settings.gstNote}`,
    `- GSTIN: ${settings.gstNumber || "23ACDPV6502B1Z2"}`,
    `- Coverage: Delivery available across India. Government Tenders accepted.`,
    `- Email: ${settings.email}`,
    `- Phone: ${settings.phoneDisplay}`,
    `- Address: ${settings.addressLine1}, ${settings.addressLine2}, ${settings.cityStatePin}, India`,
    `- Business Hours: ${settings.businessHours}`,
    "",
    "## Authorised Channel Partners",
    ...brands.map(
      (b) =>
        `### ${b.name} (${b.origin})\n${b.description}\nSpecialties: ${b.specialties.join(", ")}${b.website ? `\nManufacturer website: ${b.website}` : ""}\n`
    ),
    "## Product Divisions",
    ...categories.map(
      (c) => `### ${c.name}\nURL: ${toAbsoluteUrl(`/products?category=${c.slug}`)}\n${c.description}\n`
    ),
    "## Complete Product Catalogue & Technical Specifications",
    ...products.map((p) => {
      const brand = brands.find((b) => b.slug === p.brandSlug);
      const cat = categories.find((c) => c.slug === p.categorySlug);
      const mrp = p.showMrp && p.indicativeMrp !== null ? `${formatINR(p.indicativeMrp)} ${p.mrpUnit} (indicative, excl. GST)` : "Price on request";
      const specLines = p.specs.map((s) => `  - ${s.label}: ${s.value}`).join("\n");
      return [
        `### ${p.name}`,
        `- SKU: ${p.sku}`,
        `- URL: ${toAbsoluteUrl(`/products/${p.slug}`)}`,
        `- Division: ${cat?.name || p.categorySlug}`,
        `- Brand: ${brand?.name || p.brandSlug}`,
        `- Indicative Pricing: ${mrp}`,
        `- Availability: ${p.inStock ? "In Stock" : "Made to Order / Pre-Order"} (${p.leadTime})`,
        `- Pack Sizes: ${p.packSizes.join(", ")}`,
        `- Substrates: ${p.substrates.join(", ")}`,
        `- Applications: ${p.applications.join(", ")}`,
        `- Summary: ${p.description}`,
        ...(specLines ? [`- Specifications:\n${specLines}`] : []),
        "",
      ].join("\n");
    }),
    "## Paras Ink Matching Centre",
    `- URL: ${toAbsoluteUrl("/ink-kitchen")}`,
    `- Turnaround: ${settings.inkKitchen.turnaroundLabel}`,
    `- Colour Tolerance: ${settings.inkKitchen.deltaETarget}`,
    `- Minimum Batch: ${settings.inkKitchen.minBatchLabel}`,
    ...settings.inkKitchen.capabilities.map((cap) => `- ${cap.title}: ${cap.description}`),
    "",
    "### Workflow",
    ...settings.inkKitchen.processSteps.map((st) => `${st.step}. ${st.title}: ${st.detail}`),
    "",
    "## Downloadable Catalogues, TDS & MSDS",
    ...documents.map(
      (d) => `- ${d.title} (${d.type}, ${d.code}, ${d.fileSizeLabel}): ${toAbsoluteUrl(`/api/documents/${d.id}/download`)}`
    ),
    "",
    "## Forthcoming Events",
    ...events.map(
      (e) => `- ${e.title} (${e.dateLabel}, ${e.venue}, ${e.city}) — ${e.category}, ${e.status}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
