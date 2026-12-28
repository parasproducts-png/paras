import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/Theme";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { readDb } from "@/lib/db";
import {
  buildOrganizationGraph,
  getSiteUrl,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

const bricolageDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage-grotesque",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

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

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0920" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Paras Products",
  category: "industrial printing supplies",
  authors: [{ name: "Paras Products", url: siteUrl }],
  creator: "Paras Products",
  publisher: "Paras Products",
  formatDetection: { telephone: true, email: true, address: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  title: {
    default: "Paras Products | B2B Printing Inks, Industrial Materials & Ink Kitchen",
    template: "%s | Paras Products",
  },
  description:
    "Authorised B2B supplier since 1996 of offset, flexo, web, digital and UV inks, pressroom chemicals, digital media, PET, PP, plotter and thermal lamination paper rolls, and Pantone Ink Matching.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Paras Products",
    title: "Paras Products | Printing Inks, Industrial Materials & Ink Kitchen",
    description:
      "Offset, flexo, web, digital and UV inks, pressroom chemicals, digital media, PET, PP, paper rolls, and Pantone ink matching.",
    images: [
      {
        url: toAbsoluteUrl("/images/hero-inks.jpg"),
        ...(toAbsoluteUrl("/images/hero-inks.jpg").startsWith("https://")
          ? { secureUrl: toAbsoluteUrl("/images/hero-inks.jpg") }
          : {}),
        type: "image/jpeg",
        width: 1200,
        height: 675,
        alt: "Paras Products industrial printing inks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Products | B2B Printing & Industrial Materials Supplier",
    description:
      "Printing inks, pressroom consumables, digital media, and custom Pantone ink matching.",
    images: [
      {
        url: toAbsoluteUrl("/images/hero-inks.jpg"),
        alt: "Paras Products industrial printing inks",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.YANDEX_SITE_VERIFICATION
      ? { yandex: process.env.YANDEX_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = (await cookies()).get("paras-theme")?.value === "dark" ? "dark" : "light";
  const db = await readDb();
  const orgGraph = buildOrganizationGraph(db);

  return (
    <html
      lang="en-IN"
      data-theme={theme}
      suppressHydrationWarning
      className={`${bricolageDisplay.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(orgGraph) }}
        />
        <ThemeProvider initial={theme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
