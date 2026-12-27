"use client";

import { useState } from "react";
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
