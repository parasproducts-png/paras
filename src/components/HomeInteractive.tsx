"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RiCheckLine, RiCheckboxCircleLine, RiFileCopyLine, RiPaletteLine } from "@remixicon/react";
import {
  hexToRgb,
  hsvToRgb,
  isLightColor,
  rgbToCmyk,
  rgbToHex,
  rgbToHsv,
} from "@/lib/color";
import { ProductCard } from "./ProductCard";
import { QuoteModal, type QuoteTarget } from "./QuoteModal";
import { formatINR } from "@/lib/utils";
import type { BrandPartner, Category, Product } from "@/lib/types";

export function FeaturedProductsSection({
  products,
  categories,
  brands,
  whatsappNumber,
}: {
  products: Product[];
  categories: Category[];
  brands: BrandPartner[];
  whatsappNumber: string;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [quoteTarget, setQuoteTarget] = useState<QuoteTarget | null>(null);

  const visible =
    activeCategory === "all"
      ? products.slice(0, 6)
      : products.filter((p) => p.categorySlug === activeCategory).slice(0, 6);

  const catTabs = [
    { slug: "all", name: "All featured" },
    ...categories.slice(0, 4).map((c) => ({
      slug: c.slug,
      name:
        c.name.split(" ")[0] +
        (c.name.includes("Media")
          ? " media"
          : c.name.includes("Chemicals")
          ? " and blankets"
          : " inks"),
    })),
  ];

  return (
    <div>
      <div className="cat-tabs mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:mt-8 sm:flex-wrap sm:overflow-visible">
        {catTabs.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => setActiveCategory(tab.slug)}
            className={
              activeCategory === tab.slug
                ? "btn-primary min-h-[38px] shrink-0 px-3.5 text-[12.5px] sm:min-h-[40px] sm:px-4 sm:text-[13px]"
                : "btn-secondary min-h-[38px] shrink-0 px-3.5 text-[12.5px] sm:min-h-[40px] sm:px-4 sm:text-[13px]"
            }
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div data-stagger-group className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-3">
        {visible.map((product, idx) => (
          <div
            data-stagger-item
            key={product.id}
            className={`h-full min-w-0 ${idx >= 4 ? "hidden sm:block" : "block"}`}
          >
            <ProductCard
              product={product}
              category={categories.find((c) => c.slug === product.categorySlug)}
              brand={brands.find((b) => b.slug === product.brandSlug)}
              onRequestQuote={(p) =>
                setQuoteTarget({
                  productId: p.id,
                  productName: p.name,
                  productSku: p.sku,
                  indicativeMrpShown:
                    p.showMrp && p.indicativeMrp !== null
                      ? `${formatINR(p.indicativeMrp)} ${p.mrpUnit}`
                      : undefined,
                })
              }
            />
          </div>
        ))}
      </div>

      <QuoteModal
        open={Boolean(quoteTarget)}
        onClose={() => setQuoteTarget(null)}
        target={quoteTarget}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}

const SWATCH_PRESETS = [
  { name: "Imperial navy", code: "PMS 289 C", hex: "#0B1F3A", lightCheck: true },
  { name: "Antique gold", code: "PMS 872 C", hex: "#C9A14E", lightCheck: false },
  { name: "Deep violet", code: "PMS 2685 C", hex: "#5B21B6", lightCheck: true },
  { name: "Ruby packaging", code: "PMS 200 C", hex: "#A61B38", lightCheck: true },
  { name: "Process cyan", code: "ISO 2846-C", hex: "#0284C7", lightCheck: true },
];

const MINI_WEDGES = 24;
const MINI_RINGS = 6;
const MINI_CENTER = 80;
const MINI_INNER = 10;
const MINI_OUTER = 76;

function miniWedge(r0: number, r1: number, a0Deg: number, a1Deg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x0 = MINI_CENTER + r0 * Math.cos(rad(a0Deg));
  const y0 = MINI_CENTER + r0 * Math.sin(rad(a0Deg));
  const x1 = MINI_CENTER + r1 * Math.cos(rad(a0Deg));
  const y1 = MINI_CENTER + r1 * Math.sin(rad(a0Deg));
  const x2 = MINI_CENTER + r1 * Math.cos(rad(a1Deg));
  const y2 = MINI_CENTER + r1 * Math.sin(rad(a1Deg));
  const x3 = MINI_CENTER + r0 * Math.cos(rad(a1Deg));
  const y3 = MINI_CENTER + r0 * Math.sin(rad(a1Deg));
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r1.toFixed(1)} ${r1.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} A${r0.toFixed(1)} ${r0.toFixed(1)} 0 0 0 ${x0.toFixed(1)} ${y0.toFixed(1)} Z`;
}

export function InkSwatchPreviewWidget() {
  const [hex, setHex] = useState(SWATCH_PRESETS[1].hex);
  const [code, setCode] = useState(SWATCH_PRESETS[1].code);
  const [name, setName] = useState(SWATCH_PRESETS[1].name);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const cells = useMemo(() => {
    const out: { key: string; d: string; fill: string; h: number; s: number }[] = [];
    const ringStep = (MINI_OUTER - MINI_INNER) / MINI_RINGS;
    const wedgeStep = 360 / MINI_WEDGES;
    for (let r = 0; r < MINI_RINGS; r++) {
      const r0 = MINI_INNER + r * ringStep;
      const r1 = r0 + ringStep + 0.4;
      const sat = Math.round(((r + 1) / MINI_RINGS) * 100);
      for (let w = 0; w < MINI_WEDGES; w++) {
        const h = Math.round(((205 - w * wedgeStep) % 360 + 360) % 360);
        out.push({
          key: `${r}-${w}`,
          d: miniWedge(r0, r1, w * wedgeStep - 0.25, (w + 1) * wedgeStep + 0.25),
          fill: rgbToHex(hsvToRgb({ h, s: sat, v: 94 })),
          h,
          s: sat,
        });
      }
    }
    return out;
  }, []);

  const rgb = useMemo(() => hexToRgb(hex), [hex]);
  const cmyk = useMemo(() => rgbToCmyk(rgb), [rgb]);
  const hsv = useMemo(() => rgbToHsv(rgb), [rgb]);

  const reticleR = MINI_INNER + (hsv.s / 100) * (MINI_OUTER - MINI_INNER);
  const rad = ((205 - hsv.h - 90) * Math.PI) / 180;
  const rx = MINI_CENTER + reticleR * Math.cos(rad);
  const ry = MINI_CENTER + reticleR * Math.sin(rad);

  const formats = [
    { key: "CMYK", value: `${cmyk.c}% ${cmyk.m}% ${cmyk.y}% ${cmyk.k}%` },
    { key: "HEX", value: hex },
    { key: "RGB", value: `${rgb.r}, ${rgb.g}, ${rgb.b}` },
  ];

  const copyVal = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
          <RiPaletteLine className="h-4 w-4 text-accent" aria-hidden="true" />
          Live shade preview
        </span>
        <span className="font-mono text-[12px] tabular-nums text-accent">
          ΔE &le; 1.0
        </span>
      </div>

      {/* Minimal side-by-side wheel & swatch preview */}
      <div className="mt-5 grid items-center gap-5 sm:grid-cols-[136px_minmax(0,1fr)]">
        <div className="mx-auto aspect-square w-[136px] shrink-0 rounded-full bg-paper p-1">
          <svg
            viewBox="0 0 160 160"
            className="ik-wheel"
            role="group"
            aria-label="Quick radial colour wheel"
          >
            {cells.map((cell) => (
              <path
                key={cell.key}
                d={cell.d}
                fill={cell.fill}
                onClick={() => {
                  setHex(cell.fill);
                  setCode(`H${cell.h} S${cell.s}`);
                  setName("Custom shade");
                }}
                className="ik-wheel-cell"
                role="button"
                tabIndex={-1}
                aria-label={`Select ${cell.fill}`}
              />
            ))}
            <circle
              cx={MINI_CENTER}
              cy={MINI_CENTER}
              r={MINI_INNER + 0.6}
              fill="#FFFFFF"
              onClick={() => {
                setHex("#FFFFFF");
                setCode("BASE-W");
                setName("White base");
              }}
              className="ik-wheel-cell"
              role="button"
              tabIndex={-1}
              aria-label="Select white base"
            />
            <circle
              cx={rx}
              cy={ry}
              r="6.5"
              fill={hex}
              stroke={isLightColor(hex) ? "#18181B" : "#FFFFFF"}
              strokeWidth="2.2"
              className="ik-wheel-reticle"
            />
          </svg>
        </div>

        <div
          className="shade-preview flex min-h-[136px] min-w-0 flex-col justify-between rounded-xl p-4"
          style={{ backgroundColor: hex }}
        >
          <span key={code} className="shade-code w-fit rounded-md bg-scrim px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
            {code}
          </span>
          <div className="w-fit rounded-lg bg-scrim px-2.5 py-1">
            <p className="text-[15px] font-semibold leading-tight text-ink">{name}</p>
          </div>
        </div>
      </div>

      {/* Essential 3 copyable print readouts */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {formats.map((f) => {
          const copied = copiedKey === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => copyVal(f.key, f.value)}
              className="ik-readout"
              title={`Copy ${f.key} value`}
            >
              <span className="flex items-center justify-between gap-1 text-[10.5px] font-semibold text-muted">
                <span>{f.key}</span>
                {copied ? (
                  <RiCheckLine size={12} className="text-success" aria-hidden="true" />
                ) : (
                  <RiFileCopyLine size={11} aria-hidden="true" />
                )}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[11px] font-semibold tabular-nums text-ink">
                {copied ? "Copied" : f.value}
              </span>
            </button>
          );
        })}
      </div>

      {/* Uncrushed preset swatches + clean full-width studio link */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-rule pt-4">
        <div className="flex shrink-0 items-center gap-2">
          {SWATCH_PRESETS.map((sw) => (
            <button
              key={sw.code}
              type="button"
              onClick={() => {
                setHex(sw.hex);
                setCode(sw.code);
                setName(sw.name);
              }}
              title={sw.name}
              aria-label={`Select shade ${sw.name}`}
              className={`swatch-disc flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                hex === sw.hex.toUpperCase() ? "border-ink" : "border-rule"
              }`}
              style={{ backgroundColor: sw.hex }}
            >
              {hex === sw.hex.toUpperCase() && (
                <RiCheckboxCircleLine
                  className={sw.lightCheck ? "h-3.5 w-3.5 swatch-check-light" : "h-3.5 w-3.5 swatch-check-dark"}
                />
              )}
            </button>
          ))}
        </div>

        <Link
          href={`/ink-kitchen?shade=${encodeURIComponent(code)}&hex=${encodeURIComponent(hex)}`}
          className="btn-primary ml-auto min-h-[40px] w-full px-5 text-[13.5px] sm:w-auto"
        >
          Open 8-format studio
        </Link>
      </div>
    </div>
  );
}
