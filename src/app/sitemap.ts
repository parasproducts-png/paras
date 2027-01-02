import type { MetadataRoute } from "next";
import { readDb } from "@/lib/db";
import { productImage } from "@/lib/product-images";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const db = await readDb();

  const latestProductUpdate = db.products.reduce<Date>((latest, product) => {
    const dt = product.updatedAt ? new Date(product.updatedAt) : latest;
    return !Number.isNaN(dt.getTime()) && dt > latest ? dt : latest;
  }, new Date("2026-01-01T00:00:00.000Z"));

  const staticPages: Array<{
    route: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    images?: string[];
  }> = [
    {
      route: "",
      changeFrequency: "weekly",
      priority: 1,
      images: [toAbsoluteUrl("/images/hero-inks.jpg")],
    },
    {
      route: "/products",
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        toAbsoluteUrl("/images/cat-offset-inks.jpg"),
        toAbsoluteUrl("/images/cat-liquid-inks.jpg"),
        toAbsoluteUrl("/images/cat-uv-inks.jpg"),
      ],
    },
    {
      route: "/ink-kitchen",
      changeFrequency: "monthly",
      priority: 0.9,
      images: [toAbsoluteUrl("/images/ink-kitchen-lab.jpg")],
    },
    {
      route: "/partners",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      route: "/resources",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      route: "/about",
      changeFrequency: "monthly",
      priority: 0.75,
      images: [toAbsoluteUrl("/images/corporate-heritage.jpg")],
    },
    {
      route: "/events",
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      route: "/contact",
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${baseUrl}${page.route}`,
    lastModified: page.route === "" || page.route === "/products" ? latestProductUpdate : new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(page.images ? { images: page.images } : {}),
  }));

  const productRoutes: MetadataRoute.Sitemap = db.products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : latestProductUpdate,
    changeFrequency: "weekly",
    priority: product.featured ? 0.9 : 0.75,
    images: [toAbsoluteUrl(productImage(product).src)],
  }));

  return [...staticRoutes, ...productRoutes];
}
