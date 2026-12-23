"use client";

import { PartnerLogo } from "./PartnerLogo";
import Link from "next/link";
import { RiChatQuoteLine } from "@remixicon/react";
import { formatINR, safeImageSrc } from "@/lib/utils";
import type { BrandPartner, Category, Product } from "@/lib/types";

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

  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-paper">
        <img
          src={safeImageSrc(product.image)}
          alt={product.name}
          width={640}
          height={480}
          className="photo-editorial h-full w-full object-cover"
        />
        {brand && <span className="absolute bottom-3 left-3"><PartnerLogo brand={brand} compact /></span>}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[13px] text-muted">
          <span className="truncate">{brand?.name || category?.name || "Paras Products"}</span>
          <span className="shrink-0 font-mono text-[12px] tabular-nums">{product.sku}</span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-2">
          <h3 className="line-clamp-2 text-[17px] font-semibold leading-snug text-ink transition-colors hover:text-accent">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-ink-2">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-rule pt-4">
          <span className="text-[13px] text-muted">Indicative MRP</span>
          <span className="font-mono text-[14px] font-semibold tabular-nums text-accent">
            {mrpLabel || "On request"}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="btn-secondary flex-1 px-4 text-[13px]"
          >
            View specs
          </Link>
          {onRequestQuote ? (
            <button
              type="button"
              onClick={() => onRequestQuote(product)}
              className="btn-primary gap-1.5 px-4 text-[13px]"
            >
              <RiChatQuoteLine className="h-4 w-4" />
              Quote
            </button>
          ) : (
            <Link
              href={`/products/${product.slug}#quote`}
              className="btn-primary gap-1.5 px-4 text-[13px]"
            >
              <RiChatQuoteLine className="h-4 w-4" />
              Quote
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
