import Link from "next/link";
import { BrandMark } from "./BrandMark";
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

  const wordmarkWords = settings.companyName.split(" ");
  const inkTones = ["cyan", "magenta", "violet", "yellow"] as const;
  let letterIdx = 0;

  return (
    <footer className="footer-shell border-t border-rule text-ink">
      <div className="footer-content mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top bar: brand mark left, inline links + email right */}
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
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="link-glide whitespace-nowrap transition-colors hover:text-ink"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Hairline divider + quiet legal & B2B note */}
        <div className="mt-8 border-t border-rule pt-7">
          <p className="max-w-[78ch] text-[13px] leading-relaxed text-muted">
            {settings.tagline} Delivery available across India. Government tenders accepted.{" "}
            {settings.gstNumber ? (
              <>
                <span className="font-mono text-ink-2">GSTIN: {settings.gstNumber}</span>.{" "}
              </>
            ) : null}
            Indicative MRPs exclude GST. Final B2B pricing is confirmed by formal quotation.{" "}
            <a href={`tel:${settings.phoneRaw}`} className="tabular-nums text-ink-2 hover:text-ink">
              {settings.phoneDisplay}
            </a>
            . {settings.businessHours}. {settings.addressLine1}, {settings.cityStatePin}.{" "}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-glide text-ink-2 hover:text-ink"
            >
              Google Maps
            </a>
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
            <p>
              © {year} {settings.companyName}. Since {settings.foundedYear}.
            </p>
            <Link href="/sitemap.xml" className="link-glide hover:text-ink">
              Sitemap
            </Link>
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
