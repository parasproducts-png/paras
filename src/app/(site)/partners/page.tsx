import { PageFilm } from "@/components/PageFilm";
import { PartnerLogo } from "@/components/PartnerLogo";
import Link from "next/link";
import { RiAwardLine, RiExternalLinkLine } from "@remixicon/react";
import { readDb } from "@/lib/db";
import { EcosystemLogos } from "@/components/EcosystemLogos";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Authorised Brand Partners",
  description:
    "Global printing ink, digital media, pressroom chemical, and adhesive manufacturers represented by Paras Products across India.",
  path: "/partners",
  image: "/images/hero-inks.jpg",
  imageAlt: "Authorised global printing ink and industrial material partners",
  keywords: [
    "authorised printing ink distributor India",
    "artience Toyo Ink distributor",
    "TechNova digital media supplier",
    "Polyplex DigiPrint",
    "DIC India inks",
    "Flint Group blankets",
  ],
});

export default async function PartnersPage() {
  const db = await readDb();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Partners", path: "/partners" },
  ]);

  const partnersJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Authorised Brand Partners — Paras Products",
    url: toAbsoluteUrl("/partners"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: db.brands.length,
      itemListElement: db.brands.map((brand, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Brand",
          name: brand.name,
          description: brand.description,
          ...(brand.website ? { url: brand.website } : {}),
        },
      })),
    },
  };

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(partnersJsonLd) }}
      />

      <PageFilm scene="partners">
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[44px]">
          Authorised brand partners
        </h1>
        <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Factory-sealed industrial consumables from global printing manufacturers.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div data-stagger-group className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {db.brands.map((brand, idx) => {
            const productCount = db.products.filter((p) => p.brandSlug === brand.slug).length;
            const tone = ["tone-cyan", "tone-magenta", "tone-violet", "tone-yellow", "tone-lime", "tone-coral"][idx % 6];
            return (
              <article
                data-stagger-item
                key={brand.id}
                className={`pigment-card ${tone} flex h-full flex-col p-7`}
              >
                <div className="flex items-center justify-between gap-3">
                  <PartnerLogo brand={brand} />
                  <span className="tone-text inline-flex items-center gap-1 text-[13px] font-medium">
                    <RiAwardLine className="h-4 w-4" />
                    Authorised
                  </span>
                </div>

                <h2 className="mt-5 text-[20px] font-semibold text-ink">{brand.name}</h2>
                <p className="mt-1 text-[13px] text-muted">{brand.origin}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-2">{brand.description}</p>
                <p className="mt-4 text-[13px] text-muted">{brand.specialties.join(", ")}</p>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-rule pt-4">
                  <Link
                    href={`/products?brand=${brand.slug}`}
                    className="link-glide text-[13px] font-semibold text-ink"
                  >
                    Browse {productCount} {productCount === 1 ? "product" : "products"}
                  </Link>
                  {brand.website && (
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      Website
                      <RiExternalLinkLine className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-4 w-full">
        <EcosystemLogos />
      </div>
    </div>
  );
}
