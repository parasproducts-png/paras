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
  title: "B2B Product Catalogue: Inks, Pressroom Chemicals, Digital Media & Paper Rolls",
  description:
    "Browse Paras Products' catalogue of offset, flexo, web, digital and UV inks, varnish, offset/UV chemicals, rubber blankets, CTP plates, packaging adhesives & hotmelt, stitching wire, plotter and thermal lamination paper rolls, PET/PP films, and digital stickers.",
  path: "/products",
  image: "/images/cat-offset-inks.jpg",
  imageAlt: "Offset, flexo, web, digital, and UV printing inks and pressroom consumables catalogue",
  keywords: [
    "offset flexo web digital UV inks",
    "inks and varnish",
    "offset UV chemicals",
    "rubber blankets",
    "CTP plates",
    "packaging adhesives hotmelt",
    "stitching wire",
    "plotter paper roll",
    "thermal lamination roll",
    "PET PP films",
    "digital stickers and allied products",
    "pressroom chemicals",
    "digital media",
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
          Browse technical specifications and request a formal B2B quotation for bulk rates.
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

      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-rule bg-paper-2 px-5 py-4 text-[12.5px] leading-relaxed text-muted">
          <strong className="font-semibold text-ink-2">Note:</strong> All third-party brand names, trademarks, logos, product images and descriptions belong to their respective owners and are used with their permission or authorisation, wherever applicable. We do not claim ownership of third-party intellectual property. Product specifications and information are subject to change without prior notice. All trademarks are acknowledged as the property of their respective owners.
        </p>
      </div>
    </div>
  );
}
