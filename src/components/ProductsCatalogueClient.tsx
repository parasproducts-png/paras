"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { RiSearchLine, RiEqualizerLine, RiCloseLine } from "@remixicon/react";
import { ProductCard } from "./ProductCard";
import { QuoteModal, type QuoteTarget } from "./QuoteModal";
import { formatINR } from "@/lib/utils";
import type { BrandPartner, Category, Product } from "@/lib/types";

const PREFERRED_SUB_ORDER = [
  "Conventional Inks",
  "Inkjet Inks",
  "Plastic Colorants",
  "UV Inks & Coatings",
  "Water-Based Flexo Inks",
  "LED-UV Flexo Inks",
  "Ink for Woven Bags",
  "Toyo Chemicals",
  "Organic Coatings Inks",
  "Chemline Varnish",
  "Offset Chemicals",
  "Thermal Plates",
  "Violet Plates",
  "UV Plates",
  "Korean Plates",
  "Lamination",
  "Mono Cartons",
  "Litho Lamination (Fluting)",
  "Dry / Semi-Dry / Wet Laminations",
  "Hardener",
  "Book Binding & Jelly Glues",
  "Food Barrier Coatings",
  "Industrial Tapes",
  "Round Wire",
  "Flat Wire",
  "Spools & Reels",
  "Spiral & Wire-O",
  "Laser Printer Films",
  "Backlit Films",
  "Label Face Films",
  "Inkjet Films",
  "Poster Media",
  "Banner Media",
  "Specialty Canvas Media",
];

export function ProductsCatalogueClient({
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
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get("category") || "all";
  const initialSub = searchParams.get("sub") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [subCategory, setSubCategory] = useState(initialSub);
  const [brand, setBrand] = useState(initialBrand);
  const [sort, setSort] = useState<"featured" | "name" | "price-asc" | "price-desc">("featured");
  const [quoteTarget, setQuoteTarget] = useState<QuoteTarget | null>(null);

  const updateUrl = (nextCat: string, nextBrand: string, nextSub = "all") => {
    const params = new URLSearchParams();
    if (nextCat !== "all") params.set("category", nextCat);
    if (nextCat !== "all" && nextSub !== "all") params.set("sub", nextSub);
    if (nextBrand !== "all") params.set("brand", nextBrand);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const subCategories = useMemo(() => {
    if (category === "all") return [];
    const counts = new Map<string, number>();
    for (const p of products) {
      if (p.categorySlug === category && p.subCategory) {
        counts.set(p.subCategory, (counts.get(p.subCategory) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        const ai = PREFERRED_SUB_ORDER.indexOf(a.name);
        const bi = PREFERRED_SUB_ORDER.indexOf(b.name);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [products, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (category !== "all" && subCategory !== "all" && (p.subCategory || "") !== subCategory) {
        return false;
      }
      if (brand !== "all" && p.brandSlug !== brand) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.subCategory || ""} ${p.shortDescription} ${p.applications.join(" ")} ${p.substrates.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "featured") return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "price-asc") return (a.indicativeMrp ?? 999999) - (b.indicativeMrp ?? 999999);
      return (b.indicativeMrp ?? -1) - (a.indicativeMrp ?? -1);
    });
  }, [products, category, subCategory, brand, query, sort]);

  const clearAll = () => {
    setQuery("");
    setCategory("all");
    setSubCategory("all");
    setBrand("all");
    setSort("featured");
    router.replace("/products", { scroll: false });
  };

  const activeCategoryObj = categories.find((c) => c.slug === category);
  const categoryCount = products.filter((p) => p.categorySlug === category).length;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="surface-card p-5">
        <div className="grid gap-3.5 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <RiSearchLine className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, SKU, substrate, or application"
              className="field-input pl-10"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubCategory("all");
                updateUrl(e.target.value, brand, "all");
              }}
              className="field-input"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by brand"
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                updateUrl(category, e.target.value, subCategory);
              }}
              className="field-input"
            >
              <option value="all">All brands</option>
              {brands.map((b) => (
                <option key={b.id} value={b.slug}>{b.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="field-input"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name">Name (A to Z)</option>
              <option value="price-asc">MRP: Low to high</option>
              <option value="price-desc">MRP: High to low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-4">
          <span className="inline-flex items-center gap-1.5 pr-1 text-[13px] text-muted">
            <RiEqualizerLine className="h-3.5 w-3.5 text-accent" />
            Category:
          </span>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSubCategory("all");
              updateUrl("all", brand, "all");
            }}
            className={category === "all" ? "btn-primary min-h-[36px] px-3.5 text-[13px]" : "btn-secondary min-h-[36px] px-3.5 text-[13px]"}
          >
            All ({products.length})
          </button>
          {categories.map((c) => {
            const count = products.filter((p) => p.categorySlug === c.slug).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCategory(c.slug);
                  setSubCategory("all");
                  updateUrl(c.slug, brand, "all");
                }}
                className={category === c.slug ? "btn-primary min-h-[36px] px-3.5 text-[13px]" : "btn-secondary min-h-[36px] px-3.5 text-[13px]"}
              >
                {c.name} ({count})
              </button>
            );
          })}
          {(query || category !== "all" || subCategory !== "all" || brand !== "all") && (
            <button
              type="button"
              onClick={clearAll}
              className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:underline"
            >
              <RiCloseLine className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        {subCategories.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-rule pt-3">
            <span className="pr-1 text-[12.5px] font-medium text-muted">
              Sub-category:
            </span>
            <button
              type="button"
              onClick={() => {
                setSubCategory("all");
                updateUrl(category, brand, "all");
              }}
              className={
                subCategory === "all"
                  ? "rounded-full border border-accent bg-accent px-3 py-1 text-[12.5px] font-semibold text-paper transition-colors"
                  : "rounded-full border border-rule bg-paper-2 px-3 py-1 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-accent hover:text-ink"
              }
            >
              All {activeCategoryObj?.name || ""} ({categoryCount})
            </button>
            {subCategories.map((sub) => (
              <button
                key={sub.name}
                type="button"
                onClick={() => {
                  setSubCategory(sub.name);
                  updateUrl(category, brand, sub.name);
                }}
                className={
                  subCategory === sub.name
                    ? "rounded-full border border-accent bg-accent px-3 py-1 text-[12.5px] font-semibold text-paper transition-colors"
                    : "rounded-full border border-rule bg-paper-2 px-3 py-1 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-accent hover:text-ink"
                }
              >
                {sub.name} ({sub.count})
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">
        <p className="text-[14px] font-semibold text-ink">
          Showing <span className="font-mono tabular-nums text-accent">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {activeCategoryObj ? ` in ${activeCategoryObj.name}` : ""}
          {category !== "all" && subCategory !== "all" ? ` · ${subCategory}` : ""}
        </p>
        {activeCategoryObj && (
          <p className="mt-1 max-w-[65ch] text-[14px] text-ink-2">{activeCategoryObj.description}</p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card mt-10 p-12 text-center">
          <h2 className="text-lg font-semibold text-ink">No matching products found</h2>
          <p className="mt-2 text-[15px] text-ink-2">
            Clear your filters or ask Paras Ink Matching Centre for custom formulations.
          </p>
          <button type="button" onClick={clearAll} className="btn-primary mt-5 px-6 text-[14px]">
            Show all products
          </button>
        </div>
      ) : (
        <div data-stagger-group className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-3">
          {filtered.map((product) => (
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
      )}

      <QuoteModal
        open={Boolean(quoteTarget)}
        onClose={() => setQuoteTarget(null)}
        target={quoteTarget}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
