import Link from "next/link";
import {
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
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
  const year = new Date().getFullYear();

  const quickActions = [
    {
      href: waUrl,
      label: "WhatsApp enquiry",
      icon: RiWhatsappLine,
      external: true,
    },
    {
      href: `mailto:${settings.email}`,
      label: `Email ${settings.email}`,
      icon: RiMailLine,
      external: false,
    },
    {
      href: `tel:${settings.phoneRaw}`,
      label: `Call ${settings.phoneDisplay}`,
      icon: RiPhoneLine,
      external: false,
    },
    {
      href: "/contact",
      label: "Office location and contact",
      icon: RiMapPinLine,
      external: false,
    },
  ];

  return (
    <footer className="footer-shell border-t border-rule text-ink-2">
      <div className="footer-content mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={settings.companyName}>
              <BrandMark />
            </Link>
            <p className="mt-5 max-w-[36ch] text-[14px] leading-relaxed text-ink-2">
              {settings.tagline}. Supplying print houses and packaging converters since{" "}
              {settings.foundedYear}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {quickActions.map((item) => {
                const Icon = item.icon;
                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="footer-icon-btn"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className="footer-icon-btn"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Four clean link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1fr_0.8fr_0.95fr_1.35fr] lg:col-span-8">
            <div>
              <h3 className="text-[14px] font-semibold text-ink">Products</h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {categories.slice(0, 5).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="transition-colors hover:text-ink"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/products" className="transition-colors hover:text-ink">
                    All products
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-ink">Company</h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {[
                  { href: "/about", label: "About us" },
                  { href: "/ink-kitchen", label: "Ink Kitchen" },
                  { href: "/partners", label: "Partners" },
                  { href: "/events", label: "Events" },
                  { href: "/contact", label: "Contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-ink">Resources</h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {[
                  { href: "/resources", label: "Catalogues and TDS" },
                  { href: "/resources?type=MSDS", label: "Safety sheets" },
                  { href: "/ink-kitchen", label: "Shade matching" },
                  { href: "/contact", label: "Request quote" },
                  { href: "/sitemap.xml", label: "Sitemap" },
                ].map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link href={item.href} className="transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-ink">Desk</h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={`tel:${settings.phoneRaw}`}
                    className="tabular-nums transition-colors hover:text-ink"
                  >
                    {settings.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="break-all transition-colors hover:text-ink"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="text-muted">{settings.businessHours}</li>
                <li className="text-muted">
                  {settings.addressLine1}, {settings.addressLine2},{" "}
                  {settings.cityStatePin}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom mt-14 border-t border-rule pt-6 text-[13px] text-muted sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p>
            © {year} {settings.companyName}. B2B printing inks and industrial materials.
          </p>
          <p className="mt-2 sm:mt-0 sm:text-right">
            Indicative MRPs exclude GST. Final pricing confirmed by quotation.
          </p>
        </div>
      </div>

      {/* Grainy rolling CMYK pigment horizon (seamless ambient drift) */}
      <div className="footer-horizon" aria-hidden="true">
        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          className="footer-waves"
        >
          <defs>
            <linearGradient id="fw-back" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-violet)" stopOpacity="0.58" />
              <stop offset="17%" stopColor="var(--color-cyan)" stopOpacity="0.48" />
              <stop offset="34%" stopColor="var(--color-magenta)" stopOpacity="0.44" />
              <stop offset="50%" stopColor="var(--color-violet)" stopOpacity="0.58" />
              <stop offset="67%" stopColor="var(--color-cyan)" stopOpacity="0.48" />
              <stop offset="84%" stopColor="var(--color-magenta)" stopOpacity="0.44" />
              <stop offset="100%" stopColor="var(--color-violet)" stopOpacity="0.58" />
            </linearGradient>
            <linearGradient id="fw-mid-left" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-magenta)" stopOpacity="0.88" />
              <stop offset="17%" stopColor="var(--color-violet)" stopOpacity="0.72" />
              <stop offset="34%" stopColor="var(--color-yellow)" stopOpacity="0.54" />
              <stop offset="50%" stopColor="var(--color-magenta)" stopOpacity="0.88" />
              <stop offset="67%" stopColor="var(--color-violet)" stopOpacity="0.72" />
              <stop offset="84%" stopColor="var(--color-yellow)" stopOpacity="0.54" />
              <stop offset="100%" stopColor="var(--color-magenta)" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="fw-mid-right" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.84" />
              <stop offset="17%" stopColor="var(--color-violet)" stopOpacity="0.76" />
              <stop offset="34%" stopColor="var(--color-yellow)" stopOpacity="0.68" />
              <stop offset="50%" stopColor="var(--color-cyan)" stopOpacity="0.84" />
              <stop offset="67%" stopColor="var(--color-violet)" stopOpacity="0.76" />
              <stop offset="84%" stopColor="var(--color-yellow)" stopOpacity="0.68" />
              <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0.84" />
            </linearGradient>
            <linearGradient id="fw-front" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-magenta)" stopOpacity="0.92" />
              <stop offset="17%" stopColor="var(--color-yellow)" stopOpacity="0.86" />
              <stop offset="34%" stopColor="var(--color-cyan)" stopOpacity="0.88" />
              <stop offset="50%" stopColor="var(--color-magenta)" stopOpacity="0.92" />
              <stop offset="67%" stopColor="var(--color-yellow)" stopOpacity="0.86" />
              <stop offset="84%" stopColor="var(--color-cyan)" stopOpacity="0.88" />
              <stop offset="100%" stopColor="var(--color-magenta)" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* Back misty peak (2880px periodic loop) */}
          <g className="footer-wave-layer footer-wave-back">
            <path
              d="M0 80 C 180 32, 360 120, 540 52 C 720 -2, 900 104, 1080 58 C 1260 18, 1340 94, 1440 80 C 1620 32, 1800 120, 1980 52 C 2160 -2, 2340 104, 2520 58 C 2700 18, 2780 94, 2880 80 L2880 300 L0 300 Z"
              fill="url(#fw-back)"
            />
          </g>
          {/* Left-center violet/magenta ridge */}
          <g className="footer-wave-layer footer-wave-mid-left">
            <path
              d="M0 112 C 190 66, 380 156, 580 108 C 780 62, 980 166, 1200 118 C 1320 90, 1380 126, 1440 112 C 1630 66, 1820 156, 2020 108 C 2220 62, 2420 166, 2640 118 C 2760 90, 2820 126, 2880 112 L2880 300 L0 300 Z"
              fill="url(#fw-mid-left)"
            />
          </g>
          {/* Right cool/gold crest */}
          <g className="footer-wave-layer footer-wave-mid-right">
            <path
              d="M0 144 C 220 186, 440 100, 680 142 C 920 184, 1140 82, 1310 116 C 1380 130, 1410 138, 1440 144 C 1660 186, 1880 100, 2120 142 C 2360 184, 2580 82, 2750 116 C 2820 130, 2850 138, 2880 144 L2880 300 L0 300 Z"
              fill="url(#fw-mid-right)"
            />
          </g>
          {/* Front rolling horizon */}
          <g className="footer-wave-layer footer-wave-front">
            <path
              d="M0 176 C 180 218, 360 144, 560 188 C 760 232, 960 152, 1180 188 C 1320 212, 1385 162, 1440 176 C 1620 218, 1800 144, 2000 188 C 2200 232, 2400 152, 2620 188 C 2760 212, 2825 162, 2880 176 L2880 300 L0 300 Z"
              fill="url(#fw-front)"
            />
          </g>
        </svg>
        <div className="footer-grain" />
      </div>
    </footer>
  );
}
