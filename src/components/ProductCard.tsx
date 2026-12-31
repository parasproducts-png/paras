"use client";

import { useId } from "react";
import Link from "next/link";
import { RiChatQuoteLine } from "@remixicon/react";
import { PartnerLogo } from "./PartnerLogo";
import { formatINR, safeImageSrc } from "@/lib/utils";
import type { BrandPartner, Category, Product } from "@/lib/types";

// Match droplet framing to photos that actually show liquid/paste ink or paint.
const INK_DROP_IMAGE_TONES: Record<string, { pigment: string; soft: string; edge: string }> = {
  "/images/cat-offset-inks.jpg": {
    pigment: "var(--color-magenta)",
    soft: "var(--ps-coral-rim)",
    edge: "var(--color-magenta)",
  },
  "/images/cat-liquid-inks.jpg": {
    pigment: "var(--color-cyan)",
    soft: "var(--ps-cyan-rim)",
    edge: "var(--ps-cyan-mid)",
  },
};

const CATEGORY_TONES: Record<string, string> = {
  "inks-and-varnish": "cyan",
  "offset-uv-chemicals": "violet",
  "rubber-blankets": "amber",
  "ctp-plates": "cyan",
  "packaging-adhesives-hotmelt": "coral",
  "stitching-wire": "amber",
  "plotter-paper-roll": "emerald",
  "thermal-lamination-roll": "yellow",
  "pet-pp-films": "emerald",
  "backlit-laser-inkjet-label-face-films": "cyan",
  "digital-stickers-allied-products": "magenta",
  other: "cyan",
  // Legacy fallback keys
  "offset-printing-inks": "cyan",
  "flexo-gravure-liquid-inks": "yellow",
  "uv-led-uv-inks": "violet",
  "specialty-screen-inks": "magenta",
  "digital-print-media": "emerald",
  "pressroom-chemicals-blankets": "amber",
  "lamination-adhesives-coatings": "coral",
};

const TONE_VARS: Record<string, { pigment: string; soft: string; edge: string }> = {
  cyan: { pigment: "var(--color-cyan)", soft: "var(--ps-cyan-rim)", edge: "var(--ps-cyan-mid)" },
  yellow: { pigment: "var(--color-yellow)", soft: "var(--color-accent)", edge: "var(--color-yellow)" },
  violet: { pigment: "var(--color-violet)", soft: "var(--ps-violet-rim)", edge: "var(--color-violet)" },
  magenta: { pigment: "var(--color-magenta)", soft: "var(--ps-coral-rim)", edge: "var(--color-magenta)" },
  emerald: { pigment: "var(--color-success)", soft: "var(--ps-lime-rim)", edge: "var(--ps-lime-deep)" },
  amber: { pigment: "var(--color-yellow)", soft: "var(--ps-lime-rim)", edge: "var(--color-yellow)" },
  coral: { pigment: "var(--ps-coral-rim)", soft: "var(--color-yellow)", edge: "var(--color-magenta)" },
};

export function ProductCard({
  product,
  category,
  brand,
  onRequestQuote,
}: {
  product: Product;
  category?: Category;
  brand?: BrandPartner;
  onRequestQuote?: (product: Product) => void;
}) {
  const mrpLabel =
    product.showMrp && product.indicativeMrp !== null
      ? `${formatINR(product.indicativeMrp)} ${product.mrpUnit}`
      : null;

  const imageSrc = safeImageSrc(product.image);
  const isRealPackPhoto = imageSrc.startsWith("/images/catalogue/");
  const dropTone = INK_DROP_IMAGE_TONES[imageSrc];
  const toneKey = CATEGORY_TONES[product.categorySlug] || "cyan";
  const tone = dropTone || TONE_VARS[toneKey];
  const isInkDrop = Boolean(dropTone);
  const rawId = useId();
  const clipId = `ink-drop-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <article
      className="ink-tag"
      style={{
        ["--tag-pigment" as string]: tone.pigment,
        ["--tag-soft" as string]: tone.soft,
        ["--tag-edge" as string]: tone.edge,
      }}
    >
      {/* Subtle pigment top-wash overlay to differentiate cards cleanly */}
      <span aria-hidden="true" className="ink-tag-overlay" />

      {/* Punched hang-tag eyelet hole */}
      <span aria-hidden="true" className="ink-tag-hole" />

        {/* Ink-drop specimen for ink/paint categories; clean rectangular frame for media, rolls, blankets, and chemicals */}
        <Link
          href={`/products/${product.slug}`}
          className="ink-tag-specimen"
          aria-label={`View ${product.name}`}
        >
        {isInkDrop ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 220 190"
            className="ink-tag-wash"
          >
            <defs>
              <clipPath id={clipId}>
                <path d="M110 18 C 128 48, 164 88, 164 124 C 164 156, 140 174, 110 174 C 80 174, 56 156, 56 124 C 56 88, 92 48, 110 18 Z" />
              </clipPath>
            </defs>
            {/* Outer watercolor bleed strokes */}
            <ellipse
              cx="104"
              cy="118"
              rx="72"
              ry="44"
              fill="var(--tag-pigment)"
              opacity="0.16"
              transform="rotate(-14 104 118)"
            />
            <ellipse
              cx="118"
              cy="126"
              rx="68"
              ry="32"
              fill="var(--tag-soft)"
              opacity="0.22"
              transform="rotate(9 118 126)"
            />
            <path
              d="M44 108 C 72 90, 152 94, 180 112"
              fill="none"
              stroke="var(--tag-pigment)"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.24"
            />
            <path
              d="M50 144 C 86 164, 144 162, 174 134"
              fill="none"
              stroke="var(--tag-soft)"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.34"
            />
            {/* Subtle ink splatter flecks */}
            <circle cx="44" cy="90" r="3" fill="var(--tag-pigment)" opacity="0.55" />
            <circle cx="34" cy="126" r="2.2" fill="var(--tag-soft)" opacity="0.5" />
            <circle cx="178" cy="84" r="2.6" fill="var(--tag-pigment)" opacity="0.48" />
            <circle cx="186" cy="128" r="3.2" fill="var(--tag-soft)" opacity="0.42" />
            <circle cx="152" cy="166" r="2" fill="var(--tag-pigment)" opacity="0.45" />
            <circle cx="62" cy="160" r="1.8" fill="var(--tag-pigment)" opacity="0.4" />

            {/* Main droplet photo frame */}
            <path
              d="M110 18 C 128 48, 164 88, 164 124 C 164 156, 140 174, 110 174 C 80 174, 56 156, 56 124 C 56 88, 92 48, 110 18 Z"
              fill="var(--tag-pigment)"
              opacity="0.18"
            />
            <image
              href={imageSrc}
              x="44"
              y="16"
              width="132"
              height="164"
              preserveAspectRatio="xMidYMid slice"
              clipPath={`url(#${clipId})`}
            />
            {/* Crisp wet-edge droplet outline */}
            <path
              d="M110 18 C 128 48, 164 88, 164 124 C 164 156, 140 174, 110 174 C 80 174, 56 156, 56 124 C 56 88, 92 48, 110 18 Z"
              fill="none"
              stroke="var(--tag-pigment)"
              strokeWidth="2.4"
              opacity="0.72"
            />
            {/* Tiny glossy ink highlight */}
            <path
              d="M90 88 C 80 106, 76 124, 82 138"
              fill="none"
              stroke="var(--color-logo-plate)"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        ) : (
          <div className={isRealPackPhoto ? "ink-tag-rect ink-tag-rect--contain" : "ink-tag-rect"}>
            <img
              src={imageSrc}
              alt={product.name}
              width={640}
              height={480}
              loading="lazy"
              className={
                isRealPackPhoto
                  ? "ink-tag-img h-full w-full object-contain"
                  : "ink-tag-img photo-editorial h-full w-full object-cover"
              }
            />
          </div>
        )}
      </Link>

      {/* Specimen details */}
      <div className="flex flex-1 flex-col items-center px-2.5 pb-3 text-center sm:px-5 sm:pb-5">
        <span className="ink-tag-sku font-mono text-[10px] font-semibold tabular-nums sm:text-[11px]">
          {product.sku}
        </span>

        {product.subCategory && (
          <span className="mt-1 line-clamp-1 text-[10.5px] font-medium text-muted sm:text-[11.5px]">
            {product.subCategory}
          </span>
        )}

        <Link href={`/products/${product.slug}`} className="mt-1 sm:mt-1.5">
          <h3 className="line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink transition-colors hover:text-accent sm:text-[17px]">
            {product.name}
          </h3>
        </Link>

        {brand && (
          <div className="mt-2 flex items-center justify-center gap-2 sm:mt-2.5">
            <PartnerLogo brand={brand} compact />
          </div>
        )}

        <p className="mt-3 hidden line-clamp-2 text-[13.5px] leading-relaxed text-ink-2 sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-auto w-full pt-3 sm:pt-4">
          <div className="flex flex-col items-center gap-0.5 border-t border-dashed border-rule pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:pt-3.5 sm:text-left">
            <span className="text-[11px] text-muted sm:text-[12px]">Indicative MRP</span>
            <span className="font-mono text-[12.5px] font-semibold tabular-nums text-accent sm:text-[14px]">
              {mrpLabel || "On request"}
            </span>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5 sm:mt-4 sm:flex-row sm:items-center sm:gap-2.5">
            <Link
              href={`/products/${product.slug}`}
              className="btn-secondary min-h-[34px] w-full px-2.5 text-[12px] sm:min-h-[40px] sm:w-auto sm:flex-1 sm:px-3 sm:text-[13px]"
            >
              View specs
            </Link>
            {onRequestQuote ? (
              <button
                type="button"
                onClick={() => onRequestQuote(product)}
                className="btn-primary min-h-[34px] w-full gap-1 px-2.5 text-[12px] sm:min-h-[40px] sm:w-auto sm:gap-1.5 sm:px-4 sm:text-[13px]"
              >
                <RiChatQuoteLine className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                Quote
              </button>
            ) : (
              <Link
                href={`/products/${product.slug}#quote`}
                className="btn-primary min-h-[34px] w-full gap-1 px-2.5 text-[12px] sm:min-h-[40px] sm:w-auto sm:gap-1.5 sm:px-4 sm:text-[13px]"
              >
                <RiChatQuoteLine className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                Quote
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
