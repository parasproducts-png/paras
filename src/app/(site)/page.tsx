import { PartnerLogo } from "@/components/PartnerLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import {
  RiAwardLine,
  RiCalendarLine,
  RiAddLine,
  RiDownloadLine,
  RiFileTextLine,
  RiFlaskLine,
  RiStackLine,
  RiArrowRightUpLine,
  RiDropLine,
  RiPaletteLine,
  RiSparklingLine,
  RiFileList3Line,
  RiShieldCheckLine,
  RiTruckLine,
} from "@remixicon/react";
import { readDb } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { PageFilm } from "@/components/PageFilm";
import { AnswerBlocks } from "@/components/AnswerBlocks";
import { SystemOverviewPanel } from "@/components/SystemOverviewPanel";
import { JourneyCards, type JourneyIconName } from "@/components/JourneyCards";
import { PigmentSpotlightCards } from "@/components/PigmentSpotlightCards";
import { ShadeExplorer } from "@/components/ShadeExplorer";
import { FeaturedProductsSection } from "@/components/HomeInteractive";
import { buildWhatsAppUrl, safeImageSrc } from "@/lib/utils";

const divisionIcons = new Map(Object.entries({ Layers: RiStackLine, Droplets: RiDropLine, Sparkles: RiSparklingLine, Palette: RiPaletteLine, ScrollText: RiFileList3Line, FlaskConical: RiFlaskLine, ShieldCheck: RiShieldCheckLine }));

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Paras Products | Offset, Flexo, Web, Digital & UV Inks, Pressroom Chemicals & Ink Matching Centre",
  description:
    "Authorised B2B supplier since 1998 for offset, flexo, web, digital and UV inks, pressroom chemicals, digital media, PET, PP, plotter and thermal lamination paper rolls, CTP plates, rubber blankets, adhesives, and Pantone Ink Matching.",
  path: "/",
  keywords: [
    "offset inks",
    "flexo inks",
    "web offset inks",
    "digital inks",
    "UV inks",
    "pressroom chemicals",
    "digital media",
    "PET PP films",
    "plotter paper roll",
    "thermal lamination roll",
    "Pantone ink matching",
    "Ink Matching Centre",
    "rubber blankets",
    "CTP plates",
    "stitching wire",
    "packaging adhesives hotmelt",
  ],
});

export default async function HomePage() {
  const db = await readDb();
  const { settings, categories, brands, products, documents, events } = db;
  const featuredProducts = products.filter((p) => p.featured);
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I would like to explore your printing inks and request a B2B quotation."
  );

  return (
    <div className="bg-paper">
      <PageFilm scene="home">
        <div data-hero-item className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="process-dots" aria-hidden="true" />
          <span className="text-[13px] font-medium text-muted">
            Where Chemistry meets creativity.
          </span>
        </div>
        <h1 className="font-bold">
          <span data-print-word>Printing</span>{" "}<span data-print-word>inks.</span><br />
          <span data-print-word>Precise</span>{" "}
          <span data-print-word className="hero-draw-wrap">
            <span className="process-text">colour.</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 220 18"
              preserveAspectRatio="none"
              className="hero-draw-underline"
            >
              <path
                d="M3 13 C 52 5, 118 4, 217 11"
                pathLength="1"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p data-hero-item className="mt-6 max-w-[46ch] text-base leading-relaxed text-ink-2 lg:text-lg">
          Offset, flexo, web, digital and UV inks, pressroom chemicals, digital media, PET, PP, paper rolls, and Pantone ink matching. Delivery available across India.
        </p>
        <div data-hero-item className="mt-8 flex flex-wrap gap-3">
          <Link href="/products" className="btn-primary gap-2 px-5 text-sm">
            Explore catalogue <RiArrowRightUpLine size={17} />
          </Link>
          <Link href="/ink-kitchen" className="btn-secondary gap-2 px-5 text-sm">
            <RiDropLine size={17} /> Match a shade
          </Link>
        </div>
      </PageFilm>

      {/* Print ecosystem index */}
      <section className="border-t border-rule bg-paper-2">
        <SystemOverviewPanel
          categories={categories}
          productCount={products.length}
          yearsLabel={settings.yearsExperienceLabel}
          deltaETarget={settings.inkKitchen.deltaETarget}
        />
      </section>

      {/* Value pillars: 2-column compact grid on mobile */}
      <section className="border-t border-rule bg-paper">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div data-draw-rule aria-hidden="true" className="mb-6 h-[1px] w-full origin-left bg-rule-strong sm:mb-8" />
          <div data-stagger-group className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 lg:grid-cols-4">
            {[
              { icon: RiShieldCheckLine, title: "Authorised supply", desc: "Authorised channel partners with sealed lots and Govt Tender readiness." },
              { icon: RiFlaskLine, title: "Ink Matching Centre", desc: "Spectrophotometric Pantone matching verified to ΔE under 1.0." },
              { icon: RiFileTextLine, title: "Formal B2B quotations", desc: "Technical specs on every SKU, paired with tailored bulk quotes." },
              { icon: RiTruckLine, title: "Delivery across India", desc: "Reliable dispatch across India on core ink sets and pressroom stock." },
            ].map((item) => (
              <div data-stagger-item key={item.title} className="ink-feature border-t border-rule pt-4 sm:pt-5">
                <span className="pigment"><item.icon size={21} /></span>
                <h2 className="mt-2.5 text-[15px] font-semibold leading-snug text-ink sm:mt-3 sm:text-[17px]">{item.title}</h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2 sm:mt-2 sm:text-[14px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product categories: compact 2-col (4 items) on mobile, full 3-col (6 items) on desktop */}
      <section className="border-t border-rule bg-paper-2 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div data-aos="ink-title">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Product divisions
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[16px]">
              Organised by ink chemistry, curing platform, print media, and pressroom consumables.
            </p>
          </div>

          <div data-stagger-group className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {categories.map((cat, idx) => {
              const Icon = divisionIcons.get(cat.icon) ?? RiStackLine;
              const count = products.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <Link
                  data-stagger-item
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className={`ink-division surface-card surface-card-interactive min-w-0 overflow-hidden ${idx >= 4 ? "hidden sm:block" : "block"}`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-paper">
                    <img
                      loading="lazy"
                      src={safeImageSrc(cat.id === "cat-specialty" && cat.image === "/images/cat-offset-inks.jpg" ? "/images/hero-inks.jpg" : cat.image)}
                      alt={cat.name}
                      width={640}
                      height={400}
                      className="photo-editorial h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-3 sm:p-6">
                    <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
                      <span className="pigment shrink-0"><Icon size={19} /></span>
                      <h3 className="flex-1 text-[13.5px] font-semibold leading-snug text-ink sm:text-[19px]">{cat.name}</h3>
                      <span className="hidden shrink-0 font-mono text-[12px] tabular-nums text-muted sm:inline">
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    </div>
                    <p className="mt-2.5 hidden text-[14px] leading-relaxed text-ink-2 sm:block">
                      {cat.shortDescription}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] tabular-nums text-muted sm:hidden">
                      {count} {count === 1 ? "item" : "items"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link href="/products" className="btn-secondary mt-5 w-full px-5 text-[13.5px] md:hidden">
            View all {categories.length} divisions
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section className="border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div data-aos="ink-title">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Featured formulations
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[16px]">
              Explore specifications and request a formal quotation for volume slab pricing.
            </p>
          </div>

          <FeaturedProductsSection
            products={featuredProducts.length > 0 ? featuredProducts : products}
            categories={categories}
            brands={brands}
            whatsappNumber={settings.whatsappNumber}
          />
          <Link href="/products" className="btn-secondary mt-5 w-full px-5 text-[13.5px] md:hidden">
            View all products
          </Link>
        </div>
      </section>

      <section className="kitchen-feature" aria-labelledby="kitchen-heading">
        <div className="kitchen-layout">
          <div className="kitchen-intro" data-aos="ink-title">
            <div className="mb-4 inline-flex items-center rounded-xl border border-rule bg-logo-plate px-3.5 py-2 shadow-sm">
              <img
                src="/brands/shrinaya-industries.jpg"
                alt="Shrinaya Industries — Inks for a Brighter Tomorrow"
                width={200}
                height={74}
                loading="lazy"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>
            <h2 id="kitchen-heading">{settings.inkKitchen.headline}</h2>
            <p>{settings.inkKitchen.subheadline}</p>
          </div>

          <ShadeExplorer whatsappNumber={settings.whatsappNumber} />

          <div className="kitchen-service">
            <dl className="kitchen-facts">
              <div><dt>Turnaround</dt><dd>{settings.inkKitchen.turnaroundLabel}</dd></div>
              <div><dt>Tolerance</dt><dd>{settings.inkKitchen.deltaETarget}</dd></div>
              <div><dt>Batch size</dt><dd>1 kg to drum</dd></div>
            </dl>
            <img src="/images/ink-kitchen-lab.jpg" width={1200} height={800}
              alt="Orange ink being spread beside a reference swatch" loading="lazy" />
            {settings.inkKitchen.capabilities.slice(0, 3).map(cap => (
              <details key={cap.title}>
                <summary>{cap.title}<RiAddLine size={18} aria-hidden="true" /></summary>
                <p>{cap.description}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Authorised Channel Partners */}
      <section className="border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div data-aos="ink-title">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Authorised Channel Partners
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[16px]">
              Factory-sealed inks, digital media, blankets, adhesives, papers, and stitching wire backed by manufacturer support.
            </p>
          </div>

          <div data-stagger-group className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {brands.map((brand, idx) => {
              const tone = ["tone-cyan", "tone-magenta", "tone-violet", "tone-yellow", "tone-lime", "tone-coral"][idx % 6];
              return (
                <Link
                  data-stagger-item
                  key={brand.id}
                  href={`/products?brand=${brand.slug}`}
                  className={`pigment-card ${tone} h-full flex-col p-3.5 sm:p-6 ${idx >= 4 ? "hidden sm:flex" : "flex"}`}
                >
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <PartnerLogo brand={brand} />
                    <span className="tone-text inline-flex items-center gap-1 text-[11px] font-medium sm:text-[13px]">
                      <RiAwardLine className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      Authorised
                    </span>
                  </div>
                  <h3 className="mt-3 text-[14.5px] font-semibold leading-snug text-ink sm:mt-5 sm:text-[19px]">{brand.name}</h3>
                  <p className="mt-0.5 text-[11.5px] text-muted sm:mt-1 sm:text-[13px]">{brand.origin}</p>
                  <p className="mt-3 hidden text-[14px] leading-relaxed text-ink-2 sm:block">{brand.tagline}</p>
                  <p className="mt-auto hidden pt-5 text-[13px] text-muted sm:block">
                    {brand.specialties.join(", ")}
                  </p>
                </Link>
              );
            })}
          </div>
          <Link href="/partners" className="btn-secondary mt-5 w-full px-5 text-[13.5px] md:hidden">
            View all {brands.length} partners
          </Link>
        </div>
      </section>

      {/* Company heritage with taped print-swatch milestone cards */}
      <section className="border-t border-rule bg-paper-2 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <figure
                data-aos="ink-photo"
                className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-rule bg-paper lg:max-w-sm"
              >
                <img
                  src="/images/founder-narendra-vishwakarma.jpg"
                  alt="Mr. Narendra Vishwakarma, Founder of Paras Products"
                  width={662}
                  height={726}
                  className="photo-editorial aspect-[11/12] w-full object-cover object-top"
                />
                <figcaption className="border-t border-rule px-4 py-3">
                  <p className="text-[15px] font-bold text-ink">Mr. Narendra Vishwakarma</p>
                  <p className="text-[12.5px] text-muted">Founder, since {settings.foundedYear}</p>
                </figcaption>
              </figure>
            </div>

            <div data-aos="ink-title" className="lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
                {settings.yearsExperienceLabel} years supplying print houses
              </h2>
              <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-2">
                Founded in {settings.foundedYear} by Mr. Narendra Vishwakarma with roots in the Dainik Bhaskar Group printing ecosystem, Paras Products pairs authorised global partnerships with accountability and after-sales support.
              </p>
              <p className="mt-3 max-w-[56ch] text-[14.5px] font-semibold text-accent">
                {settings.tagline}
              </p>
              <Link href="/about" className="link-glide mt-6 inline-block text-[14px] font-semibold text-ink">
                Read the full story
              </Link>
            </div>
          </div>

          <div className="mt-16">
            <JourneyCards
              id="company-journey"
              ariaLabel="Paras Products company journey milestones from 1998 to 2027"
              steps={settings.milestones.map((m, i) => ({
                marker: m.year,
                title: m.title,
                description: m.description,
                icon: ([
                  "Flag",
                  "Globe",
                  "Layers",
                  "Sparkles",
                  "Beaker",
                  "PackageCheck",
                  "ClipboardCheck",
                  "FlaskConical",
                ] as JourneyIconName[])[i % 8],
              }))}
            />
          </div>
        </div>
      </section>

      {/* Luminous pigment spotlight cards */}
      <PigmentSpotlightCards />

      {/* Catalogues and upcoming events */}
      <section className="border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 data-aos="ink-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
                  Catalogues and datasheets
                </h2>
                <Link href="/resources" className="link-glide hidden shrink-0 text-[14px] font-semibold text-ink-2 hover:text-ink sm:inline">
                  View library
                </Link>
              </div>
              <div data-stagger-group className="mt-5 divide-y divide-rule border-y border-rule sm:mt-6">
                {documents.slice(0, 4).map((doc, idx) => {
                  const tone = ["tone-cyan", "tone-violet", "tone-magenta", "tone-yellow"][idx % 4];
                  return (
                    <div
                      data-stagger-item
                      key={doc.id}
                      className={`event-row ${tone} items-center justify-between gap-3 py-3.5 sm:py-4 ${idx >= 3 ? "hidden sm:flex" : "flex"}`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <RiStackLine className="tone-text mt-1 h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <h3 className="truncate text-[14px] font-semibold text-ink sm:whitespace-normal sm:text-[15px]">{doc.title}</h3>
                          <p className="mt-0.5 text-[12px] text-muted sm:text-[13px]">
                            {doc.type}, <span className="font-mono text-[11px] sm:text-[12px]">{doc.code}</span>
                          </p>
                        </div>
                      </div>
                      <a
                        href={`/api/documents/${doc.id}/download`}
                        className="btn-secondary min-h-[36px] shrink-0 gap-1.5 px-3 text-[12.5px] sm:min-h-[38px] sm:px-4 sm:text-[13px]"
                      >
                        <RiDownloadLine className="h-3.5 w-3.5" />
                        PDF
                      </a>
                    </div>
                  );
                })}
              </div>
              <Link href="/resources" className="btn-secondary mt-4 w-full px-5 text-[13.5px] sm:hidden">
                View all catalogues
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 data-aos="ink-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[32px]">
                  Forthcoming events
                </h2>
                <Link href="/events" className="link-glide hidden shrink-0 text-[14px] font-semibold text-ink-2 hover:text-ink sm:inline">
                  All events
                </Link>
              </div>
              <div data-stagger-group className="mt-5 divide-y divide-rule border-y border-rule sm:mt-6">
                {events.slice(0, 3).map((evt, idx) => {
                  const tone = ["tone-cyan", "tone-magenta", "tone-violet"][idx % 3];
                  return (
                    <div data-stagger-item key={evt.id} className={`event-row ${tone} py-4 sm:py-5 ${idx >= 2 ? "hidden sm:block" : "block"}`}>
                      <div className="flex items-center justify-between gap-2 text-[12.5px] text-muted sm:text-[13px]">
                        <span className="tone-text inline-flex items-center gap-1.5 font-medium">
                          <RiCalendarLine className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          {evt.dateLabel}
                        </span>
                        <span>{evt.status}</span>
                      </div>
                      <h3 className="mt-1.5 text-[15.5px] font-semibold text-ink sm:mt-2 sm:text-[17px]">{evt.title}</h3>
                      <p className="mt-0.5 text-[13px] text-ink-2 sm:mt-1 sm:text-[14px]">
                        {evt.venue}, {evt.city}
                      </p>
                    </div>
                  );
                })}
              </div>
              <Link href="/events" className="btn-secondary mt-4 w-full px-5 text-[13.5px] sm:hidden">
                View all events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Direct answer blocks for buyers and search engines */}
      <AnswerBlocks
        id="buyers-faq"
        heading="Frequently asked questions"
        subheading="Direct answers on product supply, B2B quotations, custom shade matching, and technical documentation."
        items={[
          {
            question: "What does Paras Products supply?",
            answer: `Founded in ${settings.foundedYear}, Paras Products is a B2B supplier of ${categories.map((c) => c.name.toLowerCase()).join(", ")}. We serve commercial printers, folding-carton converters, flexible packaging plants, and publication houses across India.`,
          },
          {
            question: "Which printing ink and media brands are authorised?",
            answer: `We represent authorised global and Indian lines including ${brands.map((b) => b.name).join(", ")}, supplying factory-sealed stock with batch traceability and technical datasheets.`,
          },
          {
            question: "Is Paras Products an e-commerce store or a B2B quotation portal?",
            answer: `Paras Products operates as a B2B catalogue and quotation portal rather than an online checkout. ${settings.gstNote} Customers can request bulk slab pricing directly via WhatsApp, phone (${settings.phoneDisplay}), or email (${settings.email}).`,
          },
          {
            question: "How does the Paras Ink Matching Centre work?",
            answer: `Our Ink Matching Centre matches Pantone references, brand swatches, and physical press sheets using spectrophotometric calibration targeting ${settings.inkKitchen.deltaETarget}. Typical turnaround is ${settings.inkKitchen.turnaroundLabel} with batch sizes starting at ${settings.inkKitchen.minBatchLabel}.`,
          },
          {
            question: "Do you deliver across India and accept Government Tenders?",
            answer: `Yes. Paras Products provides delivery across India and actively supplies commercial printers, packaging converters, and Government Tenders. ${settings.gstNumber ? `GSTIN: ${settings.gstNumber}.` : ""}`,
          },
        ]}
      />

      {/* Direct RFQ band */}
      <section className="luminous-cta border-t border-rule py-20">
        <span className="luminous-cta-orb luminous-cta-orb-a" aria-hidden="true" />
        <span className="luminous-cta-orb luminous-cta-orb-b" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-[56ch]">
            <h2 data-aos="ink-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
              Request bulk pricing or a custom shade proof
            </h2>
            <p className="mt-3 text-[16px] text-ink-2">
              Email{" "}
              <a href={`mailto:${settings.email}`} className="font-semibold text-accent underline underline-offset-4">
                {settings.email}
              </a>{" "}
              or submit your requirement online.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn-primary px-6 text-[14px]">
              Request quotation
            </Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp gap-2 px-6 text-[14px]">
              <WhatsAppIcon />
              WhatsApp desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
