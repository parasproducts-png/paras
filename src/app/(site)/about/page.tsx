import { PageFilm } from "@/components/PageFilm";
import { JourneyCards, type JourneyIconName } from "@/components/JourneyCards";
import Link from "next/link";
import {
  RiAwardLine,
  RiCheckboxCircleLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiGroupLine,
} from "@remixicon/react";
import { readDb } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "About Paras Products: Company History & Experience",
  description:
    "Paras Products' history supplying printing inks, industrial consumables, digital media, and Ink Kitchen colour matching services across India.",
  path: "/about",
  image: "/images/corporate-heritage.jpg",
  imageAlt: "Offset printing press and commercial print shop facility",
  keywords: [
    "about Paras Products",
    "printing ink supplier since 1996",
    "industrial printing materials India",
    "Toyo Inks Pvt Ltd distributor",
    "Polyplex Corporation Ltd distributor",
  ],
});

export default async function AboutPage() {
  const db = await readDb();
  const { settings } = db;
  const baseUrl = getSiteUrl();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${settings.companyName}`,
    url: toAbsoluteUrl("/about"),
    description: settings.tagline,
    mainEntity: { "@id": `${baseUrl}/#organization` },
  };

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutJsonLd) }}
      />

      <PageFilm scene="about">
        <h1 className="max-w-[26ch] text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[46px]">
          Supplying printing inks and pressroom materials since {settings.foundedYear}
        </h1>
        <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-2">
          Long-term pressroom partnerships built on genuine manufacturer lines and colour lab support.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-rule bg-paper-2">
              <img
                data-aos="ink-photo"
                src="/images/corporate-heritage.jpg"
                alt="Offset printing press and stacked paper in a commercial print shop"
                width={960}
                height={600}
                className="photo-editorial aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink sm:text-[34px]">
              Built around pressroom continuity
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
              Commercial printers, folding-carton converters, flexible packaging plants, and publication houses rely on Paras Products for over {settings.yearsExperienceLabel} years, pairing authorised global lines with custom matching inside our Ink Kitchen.
            </p>
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-rule pt-6 sm:grid-cols-2">
              {[
                { icon: RiShieldCheckLine, title: "Batch traceability", desc: "Factory-sealed lots with documentation.", tone: "cyan" },
                { icon: RiAwardLine, title: "Authorised supply", desc: "Direct partner brands across print segments.", tone: "lime" },
                { icon: RiTruckLine, title: "Reliable inventory", desc: "Dispatch aligned to press runs.", tone: "coral" },
                { icon: RiGroupLine, title: "Technical support", desc: "On-press and colour-lab guidance.", tone: "violet" },
              ].map((item) => (
                <div key={item.title} className={`about-pillar about-pillar-${item.tone}`}>
                  <item.icon className="about-pillar-icon h-5 w-5" />
                  <dt className="mt-2.5 text-[15px] font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-[13px] text-ink-2">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20">
          <h2 data-aos="ink-title" className="text-3xl font-bold tracking-[-0.02em] text-ink">Milestones</h2>
          <p className="mt-2 max-w-[54ch] text-[15px] text-ink-2">
            Three decades of building dependable print supply across India.
          </p>
          <div className="mt-12">
            <JourneyCards
              id="about-journey"
              ariaLabel="Paras Products milestones from 1996 to 2026"
              steps={settings.milestones.map((m, i) => ({
                marker: m.year,
                title: m.title,
                description: m.description,
                icon: (["Flag", "Globe", "Layers", "Sparkles", "Beaker", "FlaskConical"] as JourneyIconName[])[i % 6],
              }))}
            />
          </div>
        </div>

        <div className="luminous-cta mt-20 rounded-2xl border border-rule p-8 sm:p-12">
          <span className="luminous-cta-orb luminous-cta-orb-a" aria-hidden="true" />
          <span className="luminous-cta-orb luminous-cta-orb-b" aria-hidden="true" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 data-aos="ink-title" className="text-2xl font-bold text-ink sm:text-3xl">
                Partner with an experienced print supplier
              </h2>
              <ul className="mt-5 grid gap-3 text-[15px] text-ink-2 sm:grid-cols-2">
                {[
                  "Offset, flexo, gravure and LED-UV expertise",
                  "Custom Ink Kitchen Pantone matching",
                  "Indicative MRPs paired with contract rates",
                  "Downloadable TDS and safety sheets",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <RiCheckboxCircleLine className="h-4 w-4 shrink-0 text-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/contact" className="btn-primary px-6 text-[14px]">
                Contact our team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
