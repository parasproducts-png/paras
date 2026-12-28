import type { Metadata } from "next";
import type { Database, SiteSettings } from "./types";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const prodVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodVercel) {
    const normalized = prodVercel.startsWith("http") ? prodVercel : `https://${prodVercel}`;
    return normalized.replace(/\/+$/, "");
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const normalized = vercel.startsWith("http") ? vercel : `https://${vercel}`;
    return normalized.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/hero-inks.jpg": { width: 1200, height: 675 },
  "/images/cat-offset-inks.jpg": { width: 1200, height: 800 },
  "/images/cat-liquid-inks.jpg": { width: 1200, height: 800 },
  "/images/cat-uv-inks.jpg": { width: 1200, height: 800 },
  "/images/cat-print-media.jpg": { width: 1200, height: 800 },
  "/images/cat-pressroom.jpg": { width: 1200, height: 800 },
  "/images/ink-kitchen-lab.jpg": { width: 1200, height: 800 },
  "/images/corporate-heritage.jpg": { width: 1200, height: 800 },
  "/images/founder-narendra-vishwakarma.jpg": { width: 662, height: 726 },
};

function getImageMeta(pathOrUrl: string): { width: number; height: number; type: string } {
  const cleanPath = pathOrUrl.split("?")[0];
  const dims = IMAGE_DIMENSIONS[cleanPath] || { width: 1200, height: 675 };
  const ext = cleanPath.toLowerCase().split(".").pop();
  const type =
    ext === "png"
      ? "image/png"
      : ext === "webp"
      ? "image/webp"
      : "image/jpeg";
  return { ...dims, type };
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = getSiteUrl();
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getVerifiedSameAs(): string[] {
  const raw = process.env.NEXT_PUBLIC_SAME_AS || "";
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => /^https:\/\/[^\s]+$/i.test(entry));
}

export function parseIsoDateOrUndefined(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}(?:T[\d:.+-]+Z?)?$/.test(trimmed)) return undefined;
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? undefined : trimmed;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-inks.jpg",
  imageAlt = "Paras Products industrial printing inks and pressroom consumables",
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = toAbsoluteUrl(path);
  const absImage = toAbsoluteUrl(image);
  const imgMeta = getImageMeta(image);

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Paras Products",
      title,
      description,
      images: [
        {
          url: absImage,
          ...(absImage.startsWith("https://") ? { secureUrl: absImage } : {}),
          type: imgMeta.type,
          width: imgMeta.width,
          height: imgMeta.height,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: absImage, alt: imageAlt }],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildOrganizationGraph(db: Database) {
  const baseUrl = getSiteUrl();
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const localId = `${baseUrl}/#localbusiness`;
  const sameAs = getVerifiedSameAs();
  const settings: SiteSettings = db.settings;

  const streetAddress = [settings.addressLine1, settings.addressLine2]
    .filter(Boolean)
    .join(", ");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: settings.companyName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: toAbsoluteUrl("/icon.svg"),
        },
        image: toAbsoluteUrl("/images/hero-inks.jpg"),
        description: settings.tagline,
        foundingDate: String(settings.foundedYear),
        ...(settings.gstNumber ? { taxID: settings.gstNumber } : {}),
        founder: {
          "@type": "Person",
          name: "Narendra Vishwakarma",
          jobTitle: "Founder",
        },
        email: settings.email,
        telephone: settings.phoneRaw,
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        knowsAbout: db.categories.map((c) => c.name),
        address: {
          "@type": "PostalAddress",
          streetAddress,
          addressLocality: settings.cityStatePin,
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: settings.phoneRaw,
            email: settings.email,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WholesaleStore",
        "@id": localId,
        name: settings.companyName,
        url: baseUrl,
        image: toAbsoluteUrl("/images/ink-kitchen-lab.jpg"),
        description:
          "Authorised channel partner and B2B distributor of offset, flexo, web, digital, and UV inks, pressroom chemicals, digital media, PET/PP and paper rolls, and Paras Ink Matching Centre. Delivery available across India. Government tenders accepted.",
        telephone: settings.phoneRaw,
        email: settings.email,
        currenciesAccepted: "INR",
        openingHours: "Mo-Sa 10:30-20:30",
        ...(settings.gstNumber ? { taxID: settings.gstNumber } : {}),
        areaServed: "IN",
        parentOrganization: { "@id": orgId },
        address: {
          "@type": "PostalAddress",
          streetAddress,
          addressLocality: settings.cityStatePin,
          addressCountry: "IN",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Paras Products Printing Inks and Industrial Consumables",
          itemListElement: db.categories.map((cat) => ({
            "@type": "OfferCatalog",
            name: cat.name,
            url: toAbsoluteUrl(`/products?category=${cat.slug}`),
          })),
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: baseUrl,
        name: settings.companyName,
        description: settings.tagline,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}
