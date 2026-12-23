import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    categories: db.categories,
    brands: db.brands,
    products: db.products,
    documents: db.documents,
    events: db.events,
    settings: db.settings,
  });
}
