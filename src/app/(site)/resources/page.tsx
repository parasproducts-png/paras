import { PageFilm } from "@/components/PageFilm";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { ResourcesClient } from "@/components/ResourcesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product Catalogues, TDS and MSDS Downloads",
  description:
    "Download Paras Products catalogues, technical data sheets, safety sheets, and application guides in PDF format.",
};

export default async function ResourcesPage() {
  const db = await readDb();

  return (
    <div className="min-h-screen bg-paper pb-16">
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
