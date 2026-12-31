import Link from "next/link";
import {
  RiArrowRightLine,
  RiAwardLine,
  RiFileTextLine,
  RiFlaskLine,
  RiStackLine,
} from "@remixicon/react";

type PinTone = "cyan" | "emerald" | "coral" | "violet";

interface PinCardItem {
  num: string;
  tone: PinTone;
  title: string;
  description: string;
  footer: string;
  href: string;
  icon: typeof RiFlaskLine;
  offsetClass?: string;
}

const ITEMS: PinCardItem[] = [
  {
    num: "01",
    tone: "cyan",
    title: "Match every shade.",
    description:
      "Spectrophotometric Pantone and sample matching calibrated to ΔE under 1.0 at Paras Ink Matching Centre.",
    footer: "Ink Matching Centre",
    href: "/ink-kitchen",
    icon: RiFlaskLine,
  },
  {
    num: "02",
    tone: "emerald",
    title: "Print with confidence",
    description:
      "Offset, flexo, gravure, LED-UV inks, digital media, and pressroom consumables ready for quotation.",
    footer: "Full catalogue",
    href: "/products",
    icon: RiStackLine,
    offsetClass: "lg:mt-16",
  },
  {
    num: "03",
    tone: "coral",
    title: "Genuine brand supply",
    description:
      "Factory-sealed stock from our Authorised Channel Partners with reliable delivery across India.",
    footer: "Authorised Channel Partners",
    href: "/partners",
    icon: RiAwardLine,
  },
  {
    num: "04",
    tone: "violet",
    title: "Specs on demand.",
    description:
      "Download ready PDF catalogues, Technical Data Sheets (TDS), and safety sheets (MSDS) anytime.",
    footer: "TDS & MSDS",
    href: "/resources",
    icon: RiFileTextLine,
    offsetClass: "lg:mt-16",
  },
];

function PushPin({ tone }: { tone: PinTone }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      className={`pin-thumb pin-thumb-${tone}`}
    >
      {/* Contact shadow on card rim */}
      <ellipse
        cx="29"
        cy="42"
        rx="11"
        ry="4.2"
        fill="var(--color-ink)"
        opacity="0.18"
      />
      {/* Metallic needle shaft */}
      <path
        d="M27.5 31 L28.5 41"
        stroke="var(--color-muted)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Pushpin lower collar */}
      <ellipse cx="28" cy="28" rx="10.5" ry="6.2" fill="var(--pin-deep)" />
      {/* Pushpin stem */}
      <path
        d="M22.5 14 L33.5 14 L31.2 27.5 L24.8 27.5 Z"
        fill="var(--pin-body)"
      />
      {/* Pushpin stem side highlight */}
      <path
        d="M24.2 15 L27 15 L26.5 26 L25.2 26 Z"
        fill="var(--color-logo-plate)"
        opacity="0.28"
      />
      {/* Pushpin top flat cap */}
      <ellipse cx="28" cy="13.5" rx="12" ry="7" fill="var(--pin-top)" />
      {/* Cap bevel edge */}
      <ellipse
        cx="28"
        cy="13.5"
        rx="12"
        ry="7"
        fill="none"
        stroke="var(--color-logo-plate)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Crisp glossy specular crescent */}
      <path
        d="M19.5 12 C 21.5 8.8, 28 7.8, 33 9.8"
        fill="none"
        stroke="var(--color-logo-plate)"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PigmentSpotlightCards() {
  return (
    <section className="pinboard border-t border-rule bg-paper py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          data-aos="ink-title"
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Built for pressroom precision
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">
              Colour matching, authorised global lines, and technical sheets pinned around daily print production.
            </p>
          </div>
          <Link href="/contact" className="btn-secondary shrink-0 px-5 text-[14px]">
            Talk to our desk
          </Link>
        </div>

        <div className="pinboard-stage">
          {/* Winding dashed thread linking pinned cards across the board */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            className="pinboard-thread"
          >
            <path
              d="M 270 115 C 450 55, 550 185, 730 165 C 820 285, 420 265, 290 365 C 460 445, 580 390, 745 455"
              fill="none"
              stroke="var(--color-rule-strong)"
              strokeWidth="2"
              strokeDasharray="7 9"
              strokeLinecap="round"
            />
          </svg>

          <div
            data-stagger-group
            className="relative z-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mx-auto lg:max-w-[980px] lg:gap-x-20 lg:gap-y-10"
          >
            {ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  data-stagger-item
                  key={item.href}
                  className={`pin-slot ${item.offsetClass ?? ""}`}
                >
                  <Link
                    href={item.href}
                    className={`pin-card pin-tone-${item.tone}`}
                  >
                    <PushPin tone={item.tone} />
                    <div className="pin-card-inner">
                      <div className="flex items-start justify-between gap-3">
                        <span className="pin-num font-mono text-[22px] font-bold tabular-nums leading-none sm:text-[26px]">
                          {item.num}
                        </span>
                        <span className="pin-icon-tile" aria-hidden="true">
                          <Icon size={22} />
                        </span>
                      </div>

                      <h3 className="mt-5 text-[21px] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[24px]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-[14px] leading-relaxed text-ink-2 sm:text-[15px]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-rule pt-3.5 text-[13px] font-semibold">
                        <span className="pin-link-text">{item.footer}</span>
                        <RiArrowRightLine
                          size={16}
                          aria-hidden="true"
                          className="pin-arrow"
                        />
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
