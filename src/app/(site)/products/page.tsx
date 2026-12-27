import { PageFilm } from "@/components/PageFilm";
import { Suspense } from "react";
import { readDb } from "@/lib/db";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "B2B Product Catalogue: Printing Inks, Media & Pressroom Consumables",
  description:
    "Browse Paras Products' catalogue of offset inks, flexo and gravure liquid inks, LED-UV inks, digital print media, pressroom chemicals, and adhesives with indicative MRP and datasheets.",
  path: "/products",
  image: "/images/cat-offset-inks.jpg",
  imageAlt: "Offset, flexo, gravure, and UV printing ink product catalogue",
  keywords: [
    "printing ink catalogue India",
    "offset ink price list",
    "toluene-free liquid inks",
    "LED-UV ink series",
    "digital print media rolls",
    "pressroom chemicals and blankets",
  ],
});

export default async function ProductsPage() {
  const db = await readDb();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Paras Products B2B Printing Inks & Consumables Catalogue",
    url: toAbsoluteUrl("/products"),
    description:
      "Industrial printing inks, digital print media, adhesives, and pressroom consumables supplied by Paras Products.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: db.products.length,
      itemListElement: db.products.map((product, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: product.name,
        url: toAbsoluteUrl(`/products/${product.slug}`),
      })),
    },
  };

  return (
    <div className="min-h-screen bg-paper pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(collectionJsonLd) }}
      />

      <PageFilm scene="products">
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[44px]">
          Product catalogue
        </h1>
        <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">
          Indicative MRPs exclude GST. Request a formal quotation for bulk rates.
        </p>
      </PageFilm>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1440px] px-4 py-12 text-[14px] text-muted">
            Loading catalogue
          </div>
        }
      >
        <ProductsCatalogueClient
          products={db.products}
          categories={db.categories}
          brands={db.brands}
          whatsappNumber={db.settings.whatsappNumber}
        />
      </Suspense>
    </div>
  );
}
