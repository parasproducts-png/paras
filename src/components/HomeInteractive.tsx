"use client";

import { useState } from "react";
import Link from "next/link";
import { RiCheckboxCircleLine, RiPaletteLine } from "@remixicon/react";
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
      <div className="mt-8 flex flex-wrap gap-2">
        {catTabs.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => setActiveCategory(tab.slug)}
            className={
              activeCategory === tab.slug
                ? "btn-primary min-h-[40px] px-4 text-[13px]"
                : "btn-secondary min-h-[40px] px-4 text-[13px]"
            }
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div data-stagger-group className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <div data-stagger-item key={product.id} className="h-full min-w-0">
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
  { name: "Imperial navy", code: "PMS 289 C", hex: "#0B1F3A", cmyk: "100 / 76 / 28 / 65" },
  { name: "Antique gold", code: "PMS 872 C", hex: "#C9A14E", cmyk: "22 / 36 / 78 / 6" },
  { name: "Deep violet", code: "PMS 2685 C", hex: "#5B21B6", cmyk: "78 / 98 / 0 / 6" },
  { name: "Ruby packaging", code: "PMS 200 C", hex: "#A61B38", cmyk: "15 / 100 / 74 / 16" },
  { name: "Process cyan", code: "ISO 2846-C", hex: "#0284C7", cmyk: "98 / 28 / 0 / 0" },
];

export function InkSwatchPreviewWidget() {
  const [selected, setSelected] = useState(SWATCH_PRESETS[1]);

  return (
    <div className="surface-card p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
          <RiPaletteLine className="h-4 w-4 text-accent" />
          Live shade preview
        </span>
        <span className="font-mono text-[12px] tabular-nums text-accent">
          ΔE &le; 1.0
        </span>
      </div>

      <div
        className="shade-preview mt-4 flex h-32 flex-col justify-between rounded-xl p-4"
        style={{ backgroundColor: selected.hex }}
      >
        <span key={selected.code} className="shade-code w-fit rounded-md bg-scrim px-2.5 py-1 font-mono text-[12px] text-ink">
          {selected.code}
        </span>
        <div className="w-fit rounded-lg bg-scrim px-2.5 py-1">
          <p className="text-[17px] font-semibold text-ink drop-shadow">{selected.name}</p>
          <p className="text-[12px] text-ink/90">
            CMYK <span className="font-mono tabular-nums">{selected.cmyk}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {SWATCH_PRESETS.map((sw) => (
          <button
            key={sw.code}
            type="button"
            onClick={() => setSelected(sw)}
            title={sw.name}
            aria-label={`Select shade ${sw.name}`}
            className={`swatch-disc flex h-10 w-10 items-center justify-center rounded-full border-2 ${
              selected.code === sw.code ? "border-ink" : "border-rule"
            }`}
            style={{ backgroundColor: sw.hex }}
          >
            {selected.code === sw.code && <RiCheckboxCircleLine className="h-4 w-4 text-ink" />}
          </button>
        ))}
      </div>

      <Link
        href={`/ink-kitchen?shade=${encodeURIComponent(selected.code)}&hex=${encodeURIComponent(selected.hex)}`}
        className="btn-primary mt-5 w-full px-5 text-[14px]"
      >
        Open Ink Kitchen composer
      </Link>
    </div>
  );
}
