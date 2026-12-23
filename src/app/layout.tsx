import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/Theme";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { readDb } from "@/lib/db";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "600"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
  title: {
    default: "Paras Products | B2B Printing Inks, Industrial Materials & Ink Kitchen",
    template: "%s | Paras Products",
  },
  description:
    "Authorised B2B supplier of offset inks, flexo and gravure liquid inks, LED-UV systems, digital print media, pressroom chemicals, and custom Pantone Ink Kitchen shade matching.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Paras Products",
    title: "Paras Products | Printing Inks, Industrial Materials & Ink Kitchen",
    description:
      "B2B printing inks, authorised global brand partners, indicative MRP catalogue, downloadable datasheets, and custom Ink Kitchen.",
    images: [{ url: "/images/hero-inks.jpg", width: 1200, height: 675, alt: "Paras Products industrial printing inks" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Products | B2B Printing & Industrial Materials Supplier",
    description: "Printing inks, pressroom consumables, digital media, and custom Pantone ink matching.",
    images: ["/images/hero-inks.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = (await cookies()).get("paras-theme")?.value === "light" ? "light" : "dark";
  const db = await readDb();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: db.settings.companyName,
    url: siteUrl,
    email: db.settings.email,
    telephone: db.settings.phoneRaw,
    description: db.settings.tagline,
    foundingDate: String(db.settings.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${db.settings.addressLine1}, ${db.settings.addressLine2}`,
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ThemeProvider initial={theme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
