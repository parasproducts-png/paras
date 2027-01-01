import { PageFilm } from "@/components/PageFilm";
import { JourneyCards, type JourneyIconName } from "@/components/JourneyCards";
import { AnswerBlocks } from "@/components/AnswerBlocks";
import { RiCheckboxCircleLine, RiDownloadLine } from "@remixicon/react";
import { readDb } from "@/lib/db";
import { InkKitchenComposer } from "@/components/InkKitchenComposer";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Paras Ink Matching Centre — Pantone Ink Matching",
  description:
    "Paras Ink Matching Centre for custom Pantone ink matching across offset, flexo, web, digital and UV inks, verified spectrophotometrically. Delivery across India.",
  path: "/ink-kitchen",
  image: "/images/ink-kitchen-lab.jpg",
  imageAlt: "Paras Ink Matching Centre spectrophotometric colour matching laboratory",
  keywords: [
    "Paras Ink Matching Centre",
    "Ink Matching Centre",
    "Pantone ink matching",
    "custom ink matching India",
    "offset flexo UV spot ink matching",
    "spectrophotometric ink lab",
  ],
});

export default async function InkKitchenPage({
  searchParams,
}: {
  searchParams: Promise<{ shade?: string; hex?: string }>;
}) {
  const sp = await searchParams;
  const db = await readDb();
  const { inkKitchen } = db.settings;
  const brochure = db.documents.find((d) => d.code === "BR-IK-2026") || db.documents[0];
  const baseUrl = getSiteUrl();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ink Matching Centre", path: "/ink-kitchen" },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Paras Ink Matching Centre",
    serviceType: "Custom printing ink formulation and spectrophotometric shade matching",
    url: toAbsoluteUrl("/ink-kitchen"),
    provider: {
      "@id": `${baseUrl}/#organization`,
      name: db.settings.companyName,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description: `${inkKitchen.subheadline} Turnaround: ${inkKitchen.turnaroundLabel}. Tolerance: ${inkKitchen.deltaETarget}. Minimum batch: ${inkKitchen.minBatchLabel}.`,
    image: toAbsoluteUrl("/images/ink-kitchen-lab.jpg"),
  };

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceJsonLd) }}
      />

      <PageFilm scene="kitchen">
        <div className="mb-5 inline-flex items-center rounded-xl border border-rule bg-logo-plate px-4 py-2.5 shadow-sm">
          <img
            src="/brands/shrinaya-industries.jpg"
            alt="Shrinaya Industries — Inks for a Brighter Tomorrow"
            width={240}
            height={88}
            className="h-12 w-auto object-contain sm:h-14"
          />
        </div>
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
              ariaLabel="Paras Ink Matching Centre custom shade formulation workflow"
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

      <AnswerBlocks
        id="ink-kitchen-faq"
        heading="Ink Matching Centre common questions"
        items={[
          {
            question: "What colour formats can I submit for matching?",
            answer: "Submit Pantone coated or uncoated codes, CMYK percentages, HEX, RGB, HSL, CIE LAB, or OKLCH targets via our interactive shade composer, or share a physical printed press sheet for D50/D65 daylight verification.",
          },
          {
            question: "What is the standard turnaround and colour tolerance?",
            answer: `Custom formulations typically ship within ${inkKitchen.turnaroundLabel} and are spectrophotometrically calibrated to ${inkKitchen.deltaETarget} on your target paper, board, or film substrate.`,
          },
          {
            question: "What batch sizes are supported?",
            answer: `We blend from ${inkKitchen.minBatchLabel} for pilot proofs and press trials up to bulk drums for recurring commercial runs, with each approved recipe archived for repeat traceability.`,
          },
          {
            question: "Are screen-only colours identical to offset printed inks?",
            answer: "Digital RGB/HEX swatches approximate printed ink on screen. Final colour approval is verified with a physical drawdown proof on the exact production substrate under controlled daylight lighting.",
          },
        ]}
      />
    </div>
  );
}
