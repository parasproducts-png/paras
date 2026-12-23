import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import { RiMailLine, RiMapPinLine, RiPhoneLine } from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Category, SiteSettings } from "@/lib/types";

export function Footer({
  settings,
  categories,
}: {
  settings: SiteSettings;
  categories: Category[];
}) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I need a B2B quotation for printing inks and consumables."
  );

  return (
    <footer className="border-t border-rule bg-paper text-ink-2">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark />
            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-2">
              {settings.tagline}. Supplying commercial printers, packaging converters, and industrial pressrooms since {settings.foundedYear}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp gap-2 px-5 text-[14px]"
              >
                <WhatsAppIcon />
                WhatsApp enquiry
              </a>
              <a
                href={`tel:${settings.phoneRaw}`}
                className="btn-secondary gap-2 px-5 text-[14px] tabular-nums"
              >
                <RiPhoneLine className="h-4 w-4 text-accent" />
                {settings.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-ink">Product divisions</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/products?category=${cat.slug}`} className="transition-colors hover:text-ink">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-ink">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { href: "/about", label: "About" },
                { href: "/ink-kitchen", label: "Ink Kitchen" },
                { href: "/partners", label: "Brand partners" },
                { href: "/resources", label: "Catalogues and TDS" },
                { href: "/events", label: "Events" },
                { href: "/contact", label: "Request quote" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-semibold text-ink">Direct desk</h3>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li className="flex items-start gap-2.5">
                <RiMailLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${settings.email}`} className="break-all transition-colors hover:text-ink">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <RiPhoneLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${settings.phoneRaw}`} className="tabular-nums transition-colors hover:text-ink">
                  {settings.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <RiMapPinLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-muted">
                  {settings.addressLine1}, {settings.addressLine2}, {settings.cityStatePin}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-rule pt-6 text-[13px] text-muted sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p>{settings.companyName}, B2B catalogue and enquiry desk.</p>
          <p className="mt-2 max-w-[60ch] sm:mt-0 sm:text-right">
            Indicative MRPs are rough estimates excluding GST and freight. Final pricing is confirmed by quotation.
          </p>
        </div>
      </div>
    </footer>
  );
}
