import Link from "next/link";
import {
  RiDirectionLine,
  RiHome4Line,
  RiMailLine,
  RiMapPin2Fill,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, formatPhoneDisplay } from "@/lib/utils";
import type { Category, SiteSettings } from "@/lib/types";

const PRIMARY_ADDRESS = "Z-20/6, Zone-I, M.P. Nagar, Bhopal (M.P.) 462011";
const SECONDARY_ADDRESS = "Plot No. 23-24, Satpurawani, Zone-I, M.P. Nagar, Bhopal (M.P.) 462011";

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

  const primaryAddr = settings.addressLine1 && !settings.addressLine1.includes("Industrial Printing")
    ? `${settings.addressLine1}, ${settings.cityStatePin}`
    : PRIMARY_ADDRESS;

  const primaryDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${settings.companyName}, ${primaryAddr}`
  )}`;
  const secondaryDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${settings.companyName}, ${SECONDARY_ADDRESS}`
  )}`;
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

        {/* Hairline divider + clear contact details (Call, WhatsApp, Email, Directions) */}
        <div className="mt-8 border-t border-rule pt-7">
          <div className="grid gap-5 text-[13.5px] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-2.5 text-ink-2">
              <RiPhoneLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="space-y-1">
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  Call
                </span>
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="block font-semibold tabular-nums text-ink transition-colors hover:text-accent"
                >
                  {settings.phoneDisplay}
                </a>
                <a
                  href="tel:+919424558661"
                  className="block text-[12.5px] tabular-nums text-ink-2 transition-colors hover:text-accent"
                >
                  +91 94245 58661
                </a>
                <a
                  href="tel:07554354141"
                  className="block text-[12.5px] tabular-nums text-ink-2 transition-colors hover:text-accent"
                >
                  0755-4354141
                </a>
              </div>
            </div>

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

            <div className="flex items-start gap-2.5 text-ink-2">
              <RiMailLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0 space-y-1">
                <span className="block text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                  Email
                </span>
                <a
                  href={`mailto:${settings.email}`}
                  className="block break-all font-semibold text-ink transition-colors hover:text-accent"
                >
                  {settings.email}
                </a>
                <a
                  href="mailto:parasproductsbpl@gmail.com"
                  className="block break-all text-[12.5px] text-ink-2 transition-colors hover:text-accent"
                >
                  parasproductsbpl@gmail.com
                </a>
              </div>
            </div>

            <div className="space-y-3 text-ink-2">
              <a
                href={primaryDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 transition-colors hover:text-ink"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-rule bg-logo-plate">
                  <img
                    src="/brands/google-maps.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 object-contain"
                  />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                    <RiMapPin2Fill className="h-3 w-3 text-accent" aria-hidden="true" />
                    Office &middot; Directions
                  </span>
                  <span className="mt-0.5 block leading-snug text-ink group-hover:text-accent">
                    {primaryAddr}
                  </span>
                </span>
              </a>

              <a
                href={secondaryDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 transition-colors hover:text-ink"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-rule bg-logo-plate">
                  <img
                    src="/brands/google-maps.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 object-contain"
                  />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                    <RiHome4Line className="h-3 w-3 text-accent" aria-hidden="true" />
                    Branch / Godown &middot; Directions
                  </span>
                  <span className="mt-0.5 block leading-snug text-ink group-hover:text-accent">
                    {SECONDARY_ADDRESS}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <p className="mt-6 max-w-[82ch] text-[13px] leading-relaxed text-muted">
            {settings.tagline} Delivery available across India. Government tenders accepted.{" "}
            {settings.gstNumber ? (
              <>
                <span className="font-mono text-ink-2">GSTIN: {settings.gstNumber}</span>.{" "}
              </>
            ) : null}
            {settings.businessHours}.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pr-16 text-[13px] text-muted sm:pr-0">
            <p>
              © {year} {settings.companyName}. Since {settings.foundedYear}.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={primaryDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-glide inline-flex items-center gap-1.5 font-medium text-ink-2 hover:text-ink"
              >
                <RiDirectionLine className="h-4 w-4 text-accent" aria-hidden="true" />
                Office directions
              </a>
              <a
                href={secondaryDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-glide inline-flex items-center gap-1.5 font-medium text-ink-2 hover:text-ink"
              >
                <RiDirectionLine className="h-4 w-4 text-accent" aria-hidden="true" />
                Godown directions
              </a>
            </div>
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
