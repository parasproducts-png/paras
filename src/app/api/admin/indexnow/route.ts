import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { getSiteUrl } from "@/lib/seo";
import { submitToIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

export async function POST() {
  const db = await readDb();
  const baseUrl = getSiteUrl();

  const staticPaths = [
    "",
    "/products",
    "/ink-kitchen",
    "/partners",
    "/resources",
    "/about",
    "/events",
    "/contact",
  ];
  const urls = [
    ...staticPaths.map((p) => `${baseUrl}${p}`),
    ...db.products.map((p) => `${baseUrl}/products/${p.slug}`),
  ];

  const result = await submitToIndexNow(urls);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
