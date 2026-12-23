import type { MetadataRoute } from "next";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const db = await readDb();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/products",
    "/ink-kitchen",
    "/partners",
    "/resources",
    "/about",
    "/events",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/products" || route === "/ink-kitchen" ? 0.9 : 0.75,
  }));

  const productRoutes: MetadataRoute.Sitemap = db.products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(product.updatedAt || Date.now()),
    changeFrequency: "weekly",
    priority: product.featured ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
