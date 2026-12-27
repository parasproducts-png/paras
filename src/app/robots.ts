import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

const PRIVATE_PATHS = ["/admin", "/admin/", "/api/admin", "/api/auth"];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      // Classic search engines (Google, Bing, Apple, DuckDuckGo, Yahoo, Yandex, Baidu)
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "DuckDuckBot",
          "Slurp",
          "YandexBot",
          "Baiduspider",
        ],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // AI search & citation crawlers (ChatGPT Search, Claude Search, Perplexity Search)
      {
        userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // User-triggered browsing agents (private routes remain JWT-protected in middleware)
      {
        userAgent: ["ChatGPT-User", "Claude-User", "Perplexity-User"],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // AI model training & grounding crawlers (explicitly allowed for public catalogue discovery)
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "cohere-ai",
        ],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // Default fallback
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
