import Link from "next/link";
import {
  RiAwardLine,
  RiFileTextLine,
  RiFlaskLine,
  RiStackLine,
} from "@remixicon/react";

type SpotlightVariant = "wave-cyan" | "orb-lime" | "orb-coral" | "orb-violet";

interface SpotlightCardItem {
  variant: SpotlightVariant;
  title: string;
  footer: string;
  href: string;
  icon: typeof RiFlaskLine;
}

const ITEMS: SpotlightCardItem[] = [
  {
    variant: "wave-cyan",
    title: "Match every shade.",
    footer: "Ink Kitchen",
    href: "/ink-kitchen",
    icon: RiFlaskLine,
  },
  {
    variant: "orb-lime",
    title: "Print with confidence",
    footer: "Full catalogue",
    href: "/products",
    icon: RiStackLine,
  },
  {
    variant: "orb-coral",
    title: "Genuine brand supply",
    footer: "Authorised partners",
    href: "/partners",
    icon: RiAwardLine,
  },
  {
    variant: "orb-violet",
    title: "Specs on demand.",
    footer: "TDS & MSDS",
    href: "/resources",
    icon: RiFileTextLine,
  },
];

function CardArtwork({ variant }: { variant: SpotlightVariant }) {
  if (variant === "wave-cyan") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 360 300"
        preserveAspectRatio="none"
        className="ps-art ps-art-wave"
      >
        <defs>
          <radialGradient id="ps-cyan-glow" cx="50%" cy="20%" r="72%">
            <stop offset="0%" stopColor="var(--ps-cyan-rim)" stopOpacity="0.95" />
            <stop offset="35%" stopColor="var(--ps-cyan-mid)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--ps-cyan-base)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ps-cyan-edge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--ps-cyan-rim)" stopOpacity="0.85" />
            <stop offset="55%" stopColor="var(--ps-cyan-mid)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--ps-cyan-rim)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M-10 310 L-10 218 C 30 148, 72 142, 92 204 C 110 256, 134 218, 152 178 C 176 124, 214 148, 224 202 C 238 264, 266 130, 316 86 C 340 66, 358 84, 372 110 L372 310 Z"
          fill="url(#ps-cyan-glow)"
        />
        <path
          d="M-10 218 C 30 148, 72 142, 92 204 C 110 256, 134 218, 152 178 C 176 124, 214 148, 224 202 C 238 264, 266 130, 316 86 C 340 66, 358 84, 372 110"
          fill="none"
          stroke="url(#ps-cyan-edge)"
          strokeWidth="3.5"
        />
      </svg>
    );
  }

  if (variant === "orb-lime") {
    return (
      <div className="ps-art ps-art-orbs" aria-hidden="true">
        <span className="ps-orb ps-orb-lime-top" />
        <span className="ps-orb ps-orb-lime-bottom" />
      </div>
    );
  }

  if (variant === "orb-coral") {
    return (
      <div className="ps-art ps-art-orbs" aria-hidden="true">
        <span className="ps-orb ps-orb-coral-left" />
        <span className="ps-orb ps-orb-coral-right" />
        <span className="ps-orb ps-orb-coral-bottom" />
      </div>
    );
  }

  return (
    <div className="ps-art ps-art-orbs" aria-hidden="true">
      <span className="ps-orb ps-orb-violet-left" />
      <span className="ps-orb ps-orb-violet-right" />
    </div>
  );
}

export function PigmentSpotlightCards() {
  return (
    <section className="border-t border-rule bg-paper py-20 lg:py-28">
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
              Colour matching, authorised global lines, and technical sheets organised around daily print production.
            </p>
          </div>
          <Link href="/contact" className="btn-secondary shrink-0 px-5 text-[14px]">
            Talk to our desk
          </Link>
        </div>

        <div className="ps-grid">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const featured =
              item.variant === "orb-lime" || item.variant === "orb-coral";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  featured
                    ? `ps-card ps-card-${item.variant} ps-card-featured`
                    : `ps-card ps-card-${item.variant}`
                }
              >
                <CardArtwork variant={item.variant} />
                <h3 className="ps-title">{item.title}</h3>
                <div className="ps-meta">
                  <span>{item.footer}</span>
                  <span className="ps-icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
