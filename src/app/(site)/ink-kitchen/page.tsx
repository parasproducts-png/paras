import { PageFilm } from "@/components/PageFilm";
import { JourneyCards, type JourneyIconName } from "@/components/JourneyCards";
import type { Metadata } from "next";
import { RiCheckboxCircleLine, RiDownloadLine } from "@remixicon/react";
import { readDb } from "@/lib/db";
import { InkKitchenComposer } from "@/components/InkKitchenComposer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ink Kitchen and Custom Colour Matching Centre",
  description:
    "Paras Products dedicated Ink Kitchen and spectrophotometric matching centre for custom Pantone inks, sample matching, and repeatable batch blending.",
};

export default async function InkKitchenPage({
  searchParams,
}: {
  searchParams: Promise<{ shade?: string; hex?: string }>;
}) {
  const sp = await searchParams;
  const db = await readDb();
  const { inkKitchen } = db.settings;
  const brochure = db.documents.find((d) => d.code === "BR-IK-2026") || db.documents[0];

  return (
    <div className="min-h-screen bg-paper pb-20">
      <PageFilm scene="kitchen">
        <h1 className="text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[46px]">
          {inkKitchen.headline}
        </h1>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Custom Pantone and spot ink matching verified with spectrophotometric precision.
        </p>
        <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-rule py-5 min-[400px]:grid-cols-3 min-[400px]:gap-6">
          <div>
            <dt className="text-[12px] text-muted">Turnaround</dt>
            <dd className="mt-1 font-mono text-[15px] font-semibold text-ink">{inkKitchen.turnaroundLabel}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted">Tolerance</dt>
            <dd className="mt-1 font-mono text-[15px] font-semibold text-accent">{inkKitchen.deltaETarget}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted">Batching</dt>
            <dd className="mt-1 font-mono text-[15px] font-semibold text-ink">1 kg to drum</dd>
          </div>
        </dl>
        {brochure && (
          <a
            href={`/api/documents/${brochure.id}/download`}
            className="btn-primary mt-7 gap-2 px-6 text-[14px]"
          >
            <RiDownloadLine className="h-4 w-4" />
            Download brochure
          </a>
        )}
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {inkKitchen.introNote && (
          <div className="ink-note mt-10 px-6 py-4 text-[14px] leading-relaxed text-ink-2">
            {inkKitchen.introNote}
          </div>
        )}

        <div className="mt-10">
          <InkKitchenComposer
            whatsappNumber={db.settings.whatsappNumber}
            initialShade={sp.shade || "PMS 872 C"}
            initialHex={sp.hex || "#C9A14E"}
          />
        </div>

        <div className="mt-20">
          <h2 data-aos="ink-title" className="text-3xl font-bold tracking-[-0.02em] text-ink">
            From colour brief to press-ready batch
          </h2>
          <p className="mt-2 max-w-[54ch] text-[15px] text-ink-2">
            Every custom shade follows a four-stage spectrophotometric workflow.
          </p>
          <div className="mt-12">
            <JourneyCards
              id="ink-process-cards"
              ariaLabel="Ink Kitchen custom shade formulation workflow"
              steps={inkKitchen.processSteps.map((st, i) => ({
                marker: st.step,
                title: st.title,
                description: st.detail,
                icon: (["ClipboardCheck", "Beaker", "ScanEye", "PackageCheck"] as JourneyIconName[])[i % 4],
              }))}
            />
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink">Lab capabilities</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {inkKitchen.capabilities.map((cap, idx) => {
                const tone = ["about-pillar-cyan", "about-pillar-lime", "about-pillar-coral", "about-pillar-violet"][idx % 4];
                return (
                  <li key={cap.title} className={`about-pillar ${tone} flex items-start gap-3`}>
                    <RiCheckboxCircleLine className="about-pillar-icon mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">{cap.title}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{cap.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink">Lab instrumentation</h2>
            <dl className="mt-6 divide-y divide-rule border-y border-rule">
              {inkKitchen.equipment.map((eq, idx) => {
                const tone = ["tone-cyan", "tone-violet", "tone-magenta", "tone-yellow"][idx % 4];
                return (
                  <div key={eq.name} className={`event-row ${tone} py-4`}>
                    <dt className="tone-text text-[15px] font-semibold">{eq.name}</dt>
                    <dd className="mt-1 text-[14px] text-ink-2">{eq.purpose}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {inkKitchen.extraSections && inkKitchen.extraSections.length > 0 && (
          <div className="mt-14 space-y-4">
            {inkKitchen.extraSections.map((sec, idx) => (
              <div key={idx} className="surface-card p-7">
                <h2 className="text-xl font-bold text-ink">{sec.heading}</h2>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-ink-2">
                  {sec.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
