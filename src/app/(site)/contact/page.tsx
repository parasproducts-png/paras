import { PageFilm } from "@/components/PageFilm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { RiTimeLine, RiMailLine, RiPhoneLine } from "@remixicon/react";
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
    "Reach Paras Products for bulk printing ink quotations, datasheets, or Ink Kitchen shade matches at parasproducts@parasproduct.com.",
  path: "/contact",
  image: "/images/hero-inks.jpg",
  imageAlt: "Contact Paras Products sales desk and Ink Kitchen",
  keywords: [
    "Paras Products contact",
    "printing ink quotation India",
    "bulk ink supplier enquiry",
    "Ink Kitchen shade matching request",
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
        <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Request quotations, bulk contract rates, sample drawdowns, or datasheets.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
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
                    <dt className="text-[12px] text-muted">Office and ink lab</dt>
                    <dd className="mt-0.5">
                      {settings.addressLine1}
                      <br />
                      {settings.addressLine2}
                      <br />
                      {settings.cityStatePin}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-ink-2">
                  <RiTimeLine className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[12px] text-muted">Business hours</dt>
                    <dd className="mt-0.5">{settings.businessHours}</dd>
                  </div>
                </div>
              </dl>

              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-7 w-full gap-2 px-5 text-[14px]">
                <WhatsAppIcon />
                Start WhatsApp chat
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient whatsappNumber={settings.whatsappNumber} />
          </div>
        </div>
      </div>
    </div>
  );
}
