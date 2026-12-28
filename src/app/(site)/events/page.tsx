import { PageFilm } from "@/components/PageFilm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import { RiCalendarLine, RiMapPinLine } from "@remixicon/react";
import { readDb } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/utils";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  parseIsoDateOrUndefined,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Forthcoming Events & Printing Exhibitions",
  description:
    "Upcoming print and packaging trade exhibitions, technical workshops, and Paras Ink Matching Centre demonstration sessions.",
  path: "/events",
  image: "/images/hero-inks.jpg",
  imageAlt: "Printing and packaging exhibitions and Ink Kitchen workshops",
  keywords: [
    "printing exhibitions India",
    "packaging trade fairs India",
    "Ink Matching Centre workshop",
    "Paras Products events",
  ],
});

export default async function EventsPage() {
  const db = await readDb();
  const baseUrl = getSiteUrl();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
  ]);

  const eventSchemas = db.events
    .map((evt) => {
      const startDate = parseIsoDateOrUndefined(evt.startDate);
      if (!startDate) return null;
      const endDate = parseIsoDateOrUndefined(evt.endDate);
      return {
        "@context": "https://schema.org",
        "@type": "Event",
        name: evt.title,
        description: evt.description,
        startDate,
        ...(endDate ? { endDate } : {}),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        url: toAbsoluteUrl("/events"),
        location: {
          "@type": "Place",
          name: evt.venue,
          address: {
            "@type": "PostalAddress",
            addressLocality: evt.city,
            addressCountry: "IN",
          },
        },
        organizer: {
          "@id": `${baseUrl}/#organization`,
          name: db.settings.companyName,
        },
      };
    })
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      {eventSchemas.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(eventSchemas) }}
        />
      )}

      <PageFilm scene="events">
        <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink sm:text-[44px]">
          Forthcoming events
        </h1>
        <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Meet our team at trade exhibitions or reserve a colour-lab workshop slot.
        </p>
      </PageFilm>

      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div data-stagger-group className="divide-y divide-rule border-y border-rule">
          {db.events.map((evt, idx) => {
            const tone = ["tone-cyan", "tone-magenta", "tone-violet", "tone-yellow"][idx % 4];
            const waUrl = buildWhatsAppUrl(
              db.settings.whatsappNumber,
              `Hello Paras Products, I would like to schedule a meeting during ${evt.title} (${evt.dateLabel}).`
            );
            return (
              <article
                data-stagger-item
                key={evt.id}
                className={`event-row ${tone} grid gap-6 py-8 lg:grid-cols-12 lg:items-center`}
              >
                <div className="lg:col-span-3">
                  <p className="tone-text inline-flex items-center gap-2 text-[14px] font-semibold">
                    <RiCalendarLine className="h-4 w-4 shrink-0" />
                    {evt.dateLabel}
                  </p>
                  <p className="mt-2 inline-flex items-start gap-2 text-[13px] text-ink-2">
                    <RiMapPinLine className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                    <span>
                      {evt.venue}
                      <br />
                      {evt.city}
                    </span>
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[13px] text-muted">{evt.category}, {evt.status}</p>
                  <h2 className="mt-1 text-2xl font-bold text-ink">{evt.title}</h2>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{evt.description}</p>
                  {evt.booth && (
                    <p className="mt-3 text-[13px] text-muted">{evt.booth}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2.5 lg:col-span-3">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp gap-2 px-5 text-[14px]">
                    <WhatsAppIcon />
                    Book meeting
                  </a>
                  <Link href="/contact" className="btn-secondary px-5 text-[14px]">
                    Send RSVP enquiry
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="luminous-cta mt-16 rounded-2xl border border-rule p-8 sm:p-10">
          <span className="luminous-cta-orb luminous-cta-orb-a" aria-hidden="true" />
          <span className="luminous-cta-orb luminous-cta-orb-b" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-ink">Book a pressroom or Ink Matching Centre visit</h2>
              <p className="mt-2 max-w-[52ch] text-[15px] text-ink-2">
                Schedule a live drawdown demonstration or substrate trial with our technical team.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0 px-6 text-[14px]">
              Schedule visit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
