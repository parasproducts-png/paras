import { PageFilm } from "@/components/PageFilm";
import { Suspense } from "react";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "B2B Product Catalogue: Printing Inks, Media and Pressroom Consumables",
  description:
    "Browse Paras Products' catalogue of offset inks, flexo and gravure liquid inks, LED-UV inks, digital print media, pressroom chemicals, and adhesives.",
};

export default async function ProductsPage() {
  const db = await readDb();

  return (
    <div className="min-h-screen bg-paper pb-16">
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
