import { PartnerLogo } from "@/components/PartnerLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import {
  RiAwardLine,
  RiCalendarLine,
  RiCheckboxCircleLine,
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
import { PageFilm } from "@/components/PageFilm";
import { SystemOverviewPanel } from "@/components/SystemOverviewPanel";
import { EcosystemLogos } from "@/components/EcosystemLogos";
import { JourneyCards, type JourneyIconName } from "@/components/JourneyCards";
import { PigmentSpotlightCards } from "@/components/PigmentSpotlightCards";
import { FeaturedProductsSection, InkSwatchPreviewWidget } from "@/components/HomeInteractive";
import { buildWhatsAppUrl, safeImageSrc } from "@/lib/utils";

const divisionIcons = new Map(Object.entries({ Layers: RiStackLine, Droplets: RiDropLine, Sparkles: RiSparklingLine, Palette: RiPaletteLine, ScrollText: RiFileList3Line, FlaskConical: RiFlaskLine, ShieldCheck: RiShieldCheckLine }));

export const dynamic = "force-dynamic";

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
        <div data-hero-item className="mb-5 flex items-center">
          <span className="process-dots" aria-hidden="true" />
          <span className="text-[13px] font-medium text-muted">CMYK and Pantone calibrated</span>
        </div>
        <h1 className="font-bold">
          <span data-print-word>Printing</span>{" "}<span data-print-word>inks.</span><br />
          <span data-print-word>Precise</span>{" "}<span data-print-word className="process-text">colour.</span>
        </h1>
        <p data-hero-item className="mt-6 max-w-[42ch] text-base leading-relaxed text-ink-2 lg:text-lg">
          Offset, flexo and UV inks, pressroom materials, and custom shade matching.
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
          <div data-stagger-group className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 lg:grid-cols-4">
            {[
              { icon: RiShieldCheckLine, title: "Authorised supply", desc: "Direct manufacturer lines with sealed lots and batch certificates." },
              { icon: RiFlaskLine, title: "Custom Ink Kitchen", desc: "Spectrophotometric Pantone matching verified to ΔE under 1.0." },
              { icon: RiFileTextLine, title: "Indicative MRP and RFQ", desc: "Rough estimates on each SKU, paired with formal bulk quotes." },
              { icon: RiTruckLine, title: "Fast B2B dispatch", desc: "Ready stock on core process sets to protect press schedules." },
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
            {categories.slice(0, 6).map((cat, idx) => {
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
            View all divisions
          </Link>
        </div>
      </section>

      {/* Featured products with indicative MRP */}
      <section className="border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div data-aos="ink-title">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Featured formulations
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[16px]">
              Indicative MRP estimates exclude GST. Request a formal quotation for volume slab pricing.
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

      {/* Dedicated Ink Kitchen and Matching Centre */}
      <section className="border-t border-rule bg-paper-2 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div data-aos="ink-title" className="lg:col-span-6">
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[42px]">
                {settings.inkKitchen.headline}
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">
                {settings.inkKitchen.subheadline}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-rule py-5 min-[400px]:grid-cols-3 min-[400px]:gap-6">
                <div>
                  <dt className="text-[12px] text-muted">Turnaround</dt>
                  <dd className="mt-1 font-mono text-[15px] font-semibold text-ink">
                    {settings.inkKitchen.turnaroundLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-muted">Tolerance</dt>
                  <dd className="mt-1 font-mono text-[15px] font-semibold text-accent">
                    {settings.inkKitchen.deltaETarget}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-muted">Batching</dt>
                  <dd className="mt-1 font-mono text-[15px] font-semibold text-ink">
                    1 kg to drum
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 divide-y divide-rule border-b border-rule text-[14.5px] text-ink-2">
                {settings.inkKitchen.capabilities.slice(0, 3).map((cap) => (
                  <li key={cap.title} className="flex items-start gap-3 py-3.5">
                    <RiCheckboxCircleLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-ink">{cap.title}:</strong> {cap.description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/ink-kitchen" className="btn-primary px-6 text-[14px]">
                  Open Ink Kitchen
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    "Hello Paras Ink Kitchen, I need a custom Pantone or spot ink shade match."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 text-[14px]"
                >
                  Send sample on WhatsApp
                </a>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div data-aos="ink-photo" className="overflow-hidden rounded-2xl border border-rule bg-paper">
                <img
                  data-parallax="6"
                  src="/images/ink-kitchen-lab.jpg"
                  alt="Orange ink sample being checked against a colour swatch"
                  width={960}
                  height={480}
                  className="photo-editorial aspect-[16/8] w-full scale-105 object-cover"
                />
              </div>
              <InkSwatchPreviewWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Authorised brand partners */}
      <section className="border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div data-aos="ink-title">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
              Authorised brand partners
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[16px]">
              Factory-sealed inks, digital media, blankets, and coatings backed by manufacturer support.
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

        <div className="mt-2 w-full">
          <EcosystemLogos />
        </div>
      </section>

      {/* Company heritage with taped print-swatch milestone cards */}
      <section className="border-t border-rule bg-paper-2 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div data-aos="ink-photo" className="overflow-hidden rounded-2xl border border-rule bg-paper">
                <img
                  data-parallax="6"
                  src="/images/corporate-heritage.jpg"
                  alt="Offset printing press and stacked paper in a commercial print shop"
                  width={960}
                  height={600}
                  className="photo-editorial aspect-[16/10] w-full scale-105 object-cover"
                />
              </div>
            </div>

            <div data-aos="ink-title" className="lg:col-span-6">
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[42px]">
                {settings.yearsExperienceLabel} years supplying print houses
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">
                Consistent stock holding, verified lot traceability, and pressroom troubleshooting across offset, flexible packaging, and digital print.
              </p>
              <Link href="/about" className="link-glide mt-6 inline-block text-[14px] font-semibold text-ink">
                Read company history
              </Link>
            </div>
          </div>

          <div className="mt-16">
            <JourneyCards
              id="company-journey"
              ariaLabel="Paras Products company journey milestones"
              steps={settings.milestones.slice(0, 4).map((m, i) => ({
                marker: m.year,
                title: m.title,
                description: m.description,
                icon: (["Flag", "Globe", "FlaskConical", "Layers"] as JourneyIconName[])[i % 4],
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
