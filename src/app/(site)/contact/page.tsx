import { PageFilm } from "@/components/PageFilm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  RiTimeLine,
  RiMailLine,
  RiPhoneLine,
  RiTruckLine,
  RiGovernmentLine,
  RiExternalLinkLine,
  RiFileTextLine,
} from "@remixicon/react";
import { readDb } from "@/lib/db";
import { ContactFormClient } from "@/components/ContactFormClient";
import { buildWhatsAppUrl } from "@/lib/utils";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Contact & Request B2B Quotation",
  description:
    "Reach Paras Products at parasproducts@parasproduct.com, call +91 93008 82151, or WhatsApp +91 75876 53077 for bulk ink quotes, Government Tenders, and Ink Matching Centre requests.",
  path: "/contact",
  image: "/images/hero-inks.jpg",
  imageAlt: "Contact Paras Products sales desk and Paras Ink Matching Centre",
  keywords: [
    "Paras Products contact",
    "printing ink quotation India",
    "bulk ink supplier enquiry",
    "Paras Ink Matching Centre",
    "Government tender printing inks",
  ],
});

export default async function ContactPage() {
  const db = await readDb();
  const { settings } = db;
  const baseUrl = getSiteUrl();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I would like to request a B2B quotation."
  );

  const mapsQuery = encodeURIComponent(
    `${settings.companyName}, ${settings.addressLine1}, ${settings.cityStatePin}`
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${settings.companyName}`,
    url: toAbsoluteUrl("/contact"),
    mainEntity: { "@id": `${baseUrl}/#organization` },
  };

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(contactJsonLd) }}
      />

      <PageFilm scene="contact">
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[44px]">
          Contact Paras Products
        </h1>
        <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">
          Request quotations, Government Tender bids, sample drawdowns, or datasheets. Delivery available across India.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="luminous-panel p-7">
              <h2 className="text-xl font-bold text-ink">Direct contact channels</h2>
              <dl className="mt-6 space-y-5 text-[14px]">
                <a href={`mailto:${settings.email}`} className="flex items-start gap-3.5 text-ink transition-colors hover:text-accent">
                  <RiMailLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Official email</dt>
                    <dd className="mt-0.5 break-all font-semibold">{settings.email}</dd>
                  </div>
                </a>

                <a href={`tel:${settings.phoneRaw}`} className="flex items-start gap-3.5 text-ink transition-colors hover:text-accent">
                  <RiPhoneLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Direct calling</dt>
                    <dd className="mt-0.5 font-mono font-semibold tabular-nums">{settings.phoneDisplay}</dd>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-ink-2">
                  <img
                    src="/brands/google-maps.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="mt-0.5 h-5 w-5 shrink-0 object-contain"
                  />
                  <div>
                    <dt className="text-[12px] text-muted">Office &amp; Paras Ink Matching Centre</dt>
                    <dd className="mt-0.5">
                      {settings.addressLine1}
                      <br />
                      {settings.addressLine2}
                      <br />
                      {settings.cityStatePin}
                    </dd>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:underline"
                    >
                      Open in Google Maps
                      <RiExternalLinkLine className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-ink-2">
                  <RiTimeLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Business hours</dt>
                    <dd className="mt-0.5">{settings.businessHours}</dd>
                  </div>
                </div>

                {settings.gstNumber && (
                  <div className="flex items-start gap-3.5 text-ink-2">
                    <RiFileTextLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <dt className="text-[12px] text-muted">GSTIN</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-ink">{settings.gstNumber}</dd>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5 text-ink-2">
                  <RiTruckLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Shipping coverage</dt>
                    <dd className="mt-0.5 font-semibold text-ink">Delivery available across India</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-ink-2">
                  <RiGovernmentLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Institutional supply</dt>
                    <dd className="mt-0.5 font-semibold text-ink">Government Tenders accepted</dd>
                  </div>
                </div>
              </dl>

              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-7 w-full gap-2 px-5 text-[14px]">
                <WhatsAppIcon />
                WhatsApp: +91 75876 53077
              </a>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <ContactFormClient whatsappNumber={settings.whatsappNumber} />

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-rule bg-paper-2">
              <div className="flex items-center justify-between border-b border-rule px-5 py-3.5">
                <h2 className="text-[15px] font-semibold text-ink">Find us on Google Maps</h2>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:underline"
                >
                  Get directions
                  <RiExternalLinkLine className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Paras Products location on Google Maps"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
