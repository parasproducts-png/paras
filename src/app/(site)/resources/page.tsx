import { PageFilm } from "@/components/PageFilm";
import { readDb } from "@/lib/db";
import { ResourcesClient } from "@/components/ResourcesClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Product Catalogues, TDS & MSDS Downloads",
  description:
    "Download Paras Products catalogues, technical data sheets (TDS), safety data sheets (MSDS), and pressroom application guides in PDF format.",
  path: "/resources",
  image: "/images/cat-pressroom.jpg",
  imageAlt: "Printing ink catalogues, technical data sheets, and safety documents",
  keywords: [
    "printing ink catalogue PDF",
    "ink technical data sheet TDS",
    "printing ink MSDS India",
    "LED-UV ink safety sheet",
  ],
});

export default async function ResourcesPage() {
  const db = await readDb();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
  ]);

  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Catalogues and Technical Documents — Paras Products",
    url: toAbsoluteUrl("/resources"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: db.documents.length,
      itemListElement: db.documents.map((doc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "DigitalDocument",
          name: doc.title,
          description: doc.description,
          encodingFormat: "application/pdf",
          url: toAbsoluteUrl(`/api/documents/${doc.id}/download`),
        },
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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(catalogJsonLd) }}
      />

      <PageFilm scene="resources">
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[44px]">
          Catalogues and technical documents
        </h1>
        <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Download PDF product catalogues, TDS, MSDS, and pressroom guides.
        </p>
      </PageFilm>

      <ResourcesClient documents={db.documents} />
    </div>
  );
}
