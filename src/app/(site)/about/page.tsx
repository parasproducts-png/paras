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
  title: "About Paras Products: Our Story, Founder & Journey Since 1998",
  description:
    "Founded in 1998 by Mr. Narendra Vishwakarma, Paras Products delivers printing inks, pressroom consumables, digital media, authorised partnerships, and Ink Matching Centre support across India.",
  path: "/about",
  image: "/images/founder-narendra-vishwakarma.jpg",
  imageAlt: "Mr. Narendra Vishwakarma, Founder of Paras Products",
  keywords: [
    "about Paras Products",
    "Narendra Vishwakarma Paras Products",
    "printing ink supplier since 1998",
    "Toyo Ink India Pvt Ltd partner",
    "Polyplex Corporation Ltd",
    "TechNova digital print media",
    "Organic Coatings Ltd",
    "Ink Matching Centre 2027",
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
          A legacy built on trust. A vision driven by progress.
        </h1>
        <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-2">
          Founded in {settings.foundedYear} by Mr. Narendra Vishwakarma. Growing with the industry, built on trust, driven by commitment.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-6 lg:px-8">
        {/* The Vision Behind Paras Products */}
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-4">
          <h2
            data-aos="ink-title"
            className="text-2xl font-bold text-ink sm:text-[34px] lg:col-span-7 lg:col-start-1"
          >
            The vision behind Paras Products
          </h2>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <figure
              data-aos="ink-photo"
              className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-rule bg-paper-2 lg:max-w-none"
            >
              <img
                src="/images/founder-narendra-vishwakarma.jpg"
                alt="Mr. Narendra Vishwakarma, Founder of Paras Products"
                width={662}
                height={726}
                className="photo-editorial aspect-[11/12] w-full object-cover object-top"
              />
              <figcaption className="border-t border-rule px-5 py-4">
                <p className="text-[16px] font-bold text-ink">Mr. Narendra Vishwakarma</p>
                <p className="mt-0.5 text-[13px] text-muted">
                  Founder, Paras Products (Established {settings.foundedYear})
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-ink-2 lg:col-span-7 lg:col-start-1">
            <p>
              The roots of Paras Products trace back to an early understanding of the printing and newspaper industry. Before establishing Paras Products in 1998,{" "}
              <strong className="font-semibold text-ink">Mr. Narendra Vishwakarma</strong>{" "}
              gained close exposure to the industry through his father&apos;s professional association as Personal Assistant to the founder of the{" "}
              <strong className="font-semibold text-ink">Dainik Bhaskar Group</strong>.
            </p>
            <p>
              This unique exposure offered valuable insights into the functioning of the newspaper and printing industry, its operational requirements, and the importance of a reliable supply chain. During this journey, he identified a significant gap in the B2B printing and packaging sector: the lack of dependable raw material suppliers who offered not just quality products, but also accountability and consistent after-sales support.
            </p>

            <blockquote className="rounded-xl border border-rule bg-paper-2 p-5 text-[15.5px] font-semibold leading-relaxed text-ink">
              &ldquo;A supplier&apos;s responsibility should not end with the delivery of a product. It should extend to the customer&apos;s satisfaction and long-term success.&rdquo;
            </blockquote>

            <p>
              Beginning with water-based and deep-penetration printing inks, he gradually built the business through customer trust, technical understanding, and strategic associations with leading manufacturers. What started as an initiative to bring greater reliability to the industry has since evolved into a diversified portfolio anchored by strong industry partnerships.
            </p>
          </div>
        </div>

        {/* Core pillars & Growing Through Partnerships */}
        <div className="mt-20 grid items-center gap-12 lg:grid-cols-12">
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
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink sm:text-[32px]">
              Growing through partnerships
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
              A significant milestone came in 2002 when Paras Products became an authorised channel partner of{" "}
              <strong className="font-semibold text-ink">Toyo Ink India Pvt. Ltd.</strong>, followed by digital print associations with{" "}
              <strong className="font-semibold text-ink">Polyplex Corporation Ltd.</strong> (2010) and{" "}
              <strong className="font-semibold text-ink">TechNova</strong> (2016), and{" "}
              <strong className="font-semibold text-ink">Organic Coatings Ltd</strong> (2026).
            </p>
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-rule pt-6 sm:grid-cols-2">
              {[
                { icon: RiShieldCheckLine, title: "Batch traceability", desc: "Factory-sealed lots with documentation.", tone: "cyan" },
                { icon: RiAwardLine, title: "Authorised supply", desc: "Direct partner brands across print segments.", tone: "lime" },
                { icon: RiTruckLine, title: "Reliable inventory", desc: "Dispatch aligned to press runs.", tone: "coral" },
                { icon: RiGroupLine, title: "After-sales support", desc: "Accountability beyond product delivery.", tone: "violet" },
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

        {/* Full Official Journey (1998-2027) */}
        <div className="mt-20">
          <h2 data-aos="ink-title" className="text-3xl font-bold tracking-[-0.02em] text-ink">
            Our journey through the years
          </h2>
          <p className="mt-2 max-w-[54ch] text-[15px] text-ink-2">
            From our beginnings in {settings.foundedYear} to the establishment of our Ink Matching Centre in 2027.
          </p>
          <div className="mt-12">
            <JourneyCards
              id="about-journey"
              ariaLabel="Paras Products milestones from 1998 to 2027"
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

        {/* Shop & Godown Gallery */}
        <div id="gallery" className="mt-20 scroll-mt-24">
          <h2 data-aos="ink-title" className="text-3xl font-bold tracking-[-0.02em] text-ink">
            Our shop &amp; godown gallery
          </h2>
          <p className="mt-2 max-w-[54ch] text-[15px] text-ink-2">
            Real stock shelves, ready-to-dispatch drums, adhesives, and sealed ink cartons at Paras Products.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {[
              { src: "/images/gallery/ink-stock-shelves-01.jpg", caption: "Spot colour & commercial ink stock shelves" },
              { src: "/images/gallery/ink-stock-shelves-02.jpg", caption: "artience Toyo Ink specialty tins" },
              { src: "/images/gallery/godown-artience-cartons.jpg", caption: "Sealed artience ink cartons in godown" },
              { src: "/images/gallery/godown-chemline-stock.jpg", caption: "Chemline hotmelt & adhesive dispatch rack" },
              { src: "/images/gallery/godown-drums-chemicals.jpg", caption: "Pressroom chemical carboys & ink buckets" },
            ].map((item) => (
              <figure
                key={item.src}
                className="surface-card overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden bg-paper-2">
                  <img
                    src={item.src}
                    alt={item.caption}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-[12.5px] font-medium text-ink-2 sm:px-4 sm:py-3 sm:text-[13.5px]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Philosophy & Looking Ahead */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div className="surface-card p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-ink">The philosophy that drives us</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              At Paras Products, a business relationship extends far beyond a transaction. It is built on consistency, transparency, technical understanding, and the confidence customers place in their supply partner.
            </p>
            <p className="mt-4 text-[15px] font-semibold text-accent">
              To deliver more than products: to deliver reliability, responsibility, and lasting partnerships.
            </p>
          </div>
          <div className="surface-card p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-ink">Looking ahead</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              From our beginnings in 1998 to our continued expansion into new product divisions and technical capabilities, our journey reflects a constant commitment to progress and stronger customer partnerships.
            </p>
            <p className="mt-4 text-[15px] font-semibold text-ink">
              Paras Products: Growing with the Industry. Built on Trust. Driven by Commitment.
            </p>
          </div>
        </div>

        <div className="luminous-cta mt-16 rounded-2xl border border-rule p-8 sm:p-12">
          <span className="luminous-cta-orb luminous-cta-orb-a" aria-hidden="true" />
          <span className="luminous-cta-orb luminous-cta-orb-b" aria-hidden="true" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 data-aos="ink-title" className="text-2xl font-bold text-ink sm:text-3xl">
                Partner with an experienced print supplier
              </h2>
              <ul className="mt-5 grid gap-3 text-[15px] text-ink-2 sm:grid-cols-2">
                {[
                  "Offset, flexo, web, digital and LED-UV expertise",
                  "Custom Ink Matching Centre (Pantone®)",
                  "Custom B2B quotations & contract rates",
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
