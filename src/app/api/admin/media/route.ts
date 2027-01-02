import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { studioNames, selectedImageUrl } from "@/lib/product-images";

export const dynamic = "force-dynamic";

const IMG_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function listFolder(relDir: string, group: string) {
  const fullDir = path.join(process.cwd(), "public", relDir);
  try {
    const entries = await fs.readdir(fullDir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && IMG_EXT.has(path.extname(e.name).toLowerCase()))
      .map((e) => ({
        url: selectedImageUrl(`/${relDir}/${e.name}`),
        name: e.name,
        group,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const studio = [...studioNames].sort().map(name => ({
    url: `/images/studio/${name}.webp`,
    name: `${name}.webp`,
    group: "Studio",
  }));
  const [catalogue, gallery, uploads, general] = await Promise.all([
    listFolder("images/catalogue", "Catalogue"),
    listFolder("images/gallery", "Gallery"),
    listFolder("uploads", "Uploads"),
    listFolder("images", "General"),
  ]);

  return NextResponse.json({
    ok: true,
    images: [...studio, ...uploads, ...catalogue, ...gallery, ...general],
  });
}
