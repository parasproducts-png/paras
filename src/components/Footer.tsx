import Link from "next/link";
import {
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, formatPhoneDisplay } from "@/lib/utils";
import type { Category, SiteSettings } from "@/lib/types";

export function Footer({
  settings,
}: {
  settings: SiteSettings;
  categories?: Category[];
}) {
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/ink-kitchen", label: "Ink Matching Centre" },
    { href: "/partners", label: "Partners" },
    { href: "/resources", label: "Catalogues" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/contact", label: "Contact" },
  ];

  const mapsQuery = encodeURIComponent(
    `${settings.companyName}, ${settings.addressLine1}, ${settings.cityStatePin}`
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const waDisplay = formatPhoneDisplay(settings.whatsappNumber);
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I would like to enquire about your printing inks and pressroom materials."
  );

  const wordmarkWords = settings.companyName.split(" ");
  const inkTones = ["cyan", "magenta", "violet", "yellow"] as const;
  let letterIdx = 0;

  return (
    <footer className="footer-shell border-t border-rule text-ink">
      <div className="footer-content mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top bar: brand mark left, inline links right */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex w-fit items-center" aria-label={`${settings.companyName} home`}>
            <BrandMark />
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] text-ink-2">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-glide whitespace-nowrap transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Hairline divider + clear contact details (Call, WhatsApp, Email, Address) */}
        <div className="mt-8 border-t border-rule pt-7">
          <div className="grid gap-5 text-[13.5px] sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${settings.phoneRaw}`}
              className="group flex items-start gap-2.5 text-ink-2 transition-colors hover:text-ink"
            >
              <RiPhoneLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  Call
                </span>
                <span className="mt-0.5 block font-semibold tabular-nums text-ink group-hover:text-accent">
                  {settings.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-ink-2 transition-colors hover:text-ink"
            >
              <RiWhatsappLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  WhatsApp
                </span>
                <span className="mt-0.5 block font-semibold tabular-nums text-ink group-hover:text-accent">
                  {waDisplay}
                </span>
              </span>
            </a>

            <a
              href={`mailto:${settings.email}`}
              className="group flex items-start gap-2.5 text-ink-2 transition-colors hover:text-ink"
            >
              <RiMailLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  Email
                </span>
                <span className="mt-0.5 block break-all font-semibold text-ink group-hover:text-accent">
                  {settings.email}
                </span>
              </span>
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-ink-2 transition-colors hover:text-ink"
            >
              <RiMapPinLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  Address &middot; Map
                </span>
                <span className="mt-0.5 block leading-snug text-ink group-hover:text-accent">
                  {settings.addressLine1}
                  {settings.addressLine2 ? `, ${settings.addressLine2}` : ""},{" "}
                  {settings.cityStatePin}
                </span>
              </span>
            </a>
          </div>

          <p className="mt-6 max-w-[82ch] text-[13px] leading-relaxed text-muted">
            {settings.tagline} Delivery available across India. Government tenders accepted.{" "}
            {settings.gstNumber ? (
              <>
                <span className="font-mono text-ink-2">GSTIN: {settings.gstNumber}</span>.{" "}
              </>
            ) : null}
            Indicative MRPs exclude GST. Final B2B pricing is confirmed by formal quotation.{" "}
            {settings.businessHours}.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
            <p>
              © {year} {settings.companyName}. Since {settings.foundedYear}.
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-glide hover:text-ink"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>

      {/* Monumental fading wordmark with per-letter CMYK hover */}
      <div className="footer-stage" aria-hidden="true">
        <p className="footer-wordmark">
          {wordmarkWords.map((word, wIdx) => (
            <span key={`${word}-${wIdx}`} className="footer-word">
              {wIdx > 0 ? (
                <span className="inline-block w-[0.24em]" aria-hidden="true" />
              ) : null}
              {Array.from(word).map((char, cIdx) => {
                const tone = inkTones[letterIdx % inkTones.length];
                letterIdx += 1;
                return (
                  <span
                    key={`${wIdx}-${cIdx}-${char}`}
                    className="footer-letter"
                    data-ink={tone}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
