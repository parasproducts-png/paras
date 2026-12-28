import { readDb } from "@/lib/db";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/seo";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await readDb();
  const baseUrl = getSiteUrl();
  const { settings, categories, brands, products, documents } = db;

  const lines: string[] = [
    `# ${settings.companyName}`,
    "",
    `> ${settings.tagline}. Founded in ${settings.foundedYear} by Mr. Narendra Vishwakarma (${settings.yearsExperienceLabel} years of experience). B2B catalogue and quotation portal for printing inks, pressroom consumables, digital print media, and custom Pantone Ink Matching Centre in India.`,
    "",
    "Note: This is a B2B catalogue and enquiry website, not an e-commerce checkout. Indicative MRPs are rough estimates excluding GST; final pricing is confirmed via formal quotation.",
    "",
    "## Key Pages",
    `- [Home](${baseUrl}/): Overview of product divisions, authorised brand partners, Ink Kitchen, and RFQ channels.`,
    `- [Product Catalogue](${baseUrl}/products): ${products.length} printing ink, media, and pressroom SKUs across ${categories.length} divisions.`,
    `- [Ink Matching Centre](${baseUrl}/ink-kitchen): Spectrophotometric custom shade matching (turnaround: ${settings.inkKitchen.turnaroundLabel}, tolerance: ${settings.inkKitchen.deltaETarget}).`,
    `- [Authorised Channel Partners](${baseUrl}/partners): ${brands.map((b) => b.name).join(", ")}.`,
    `- [Catalogues & Technical Documents](${baseUrl}/resources): ${documents.length} downloadable PDF catalogues, TDS, MSDS, and brochures.`,
    `- [About Paras Products](${baseUrl}/about): Company history and experience since ${settings.foundedYear}.`,
    `- [Forthcoming Events](${baseUrl}/events): Print exhibitions, technical workshops, and Ink Matching Centre sessions.`,
    `- [Contact & Request Quotation](${baseUrl}/contact): Email ${settings.email}, phone ${settings.phoneDisplay}, hours ${settings.businessHours}.`,
    "",
    "## Product Divisions",
    ...categories.map(
      (cat) => `- [${cat.name}](${toAbsoluteUrl(`/products?category=${cat.slug}`)}): ${cat.shortDescription}`
    ),
    "",
    "## Featured & Catalogued Products",
    ...products.map((p) => {
      const mrp = p.showMrp && p.indicativeMrp !== null ? `${formatINR(p.indicativeMrp)} ${p.mrpUnit} (excl. GST, indicative)` : "Price on request";
      return `- [${p.name} (${p.sku})](${toAbsoluteUrl(`/products/${p.slug}`)}): ${p.shortDescription} | ${mrp}`;
    }),
    "",
    "## Full Technical Reference",
    `- [llms-full.txt](${toAbsoluteUrl("/llms-full.txt")}): Detailed product specifications, substrates, Ink Matching Centre workflow, authorised channel partners, and technical documents.`,
    `- [sitemap.xml](${toAbsoluteUrl("/sitemap.xml")}): XML sitemap of public canonical URLs.`,
    "",
    "## Official Contact",
    `- GSTIN: ${settings.gstNumber || "23ACDPV6502B1Z2"}`,
    `- Coverage: Delivery available across India. Government Tenders accepted.`,
    `- Email: ${settings.email}`,
    `- Phone: ${settings.phoneDisplay}`,
    `- Address: ${settings.addressLine1}, ${settings.addressLine2}, ${settings.cityStatePin}, India`,
    `- Hours: ${settings.businessHours}`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
