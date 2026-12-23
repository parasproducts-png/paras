import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { UPLOADS_DIR } from "@/lib/db";

const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const ALLOWED_DOC_EXT = new Set([".pdf", ".doc", ".docx", ".xlsx"]);
const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

export async function POST(req: NextRequest) {
  const session = await verifyAdminRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image"); // "image" | "document"

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File exceeds 15 MB limit" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    const allowed = kind === "document" ? ALLOWED_DOC_EXT : ALLOWED_IMAGE_EXT;
    if (!allowed.has(ext)) {
      return NextResponse.json({ error: `Unsupported file type: ${ext}` }, { status: 400 });
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .slice(0, 40);
    const filename = `${safeBase || "upload"}-${Date.now()}${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    if (kind === "document") {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOADS_DIR, filename), bytes);
      const sizeKb = Math.max(1, Math.round(bytes.byteLength / 1024));
      return NextResponse.json({
        ok: true,
        fileName: filename,
        fileSizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
      });
    } else {
      const publicUploads = path.join(process.cwd(), "public", "uploads");
      try {
        await fs.mkdir(publicUploads, { recursive: true });
        await fs.writeFile(path.join(publicUploads, filename), bytes);
        return NextResponse.json({ ok: true, url: `/uploads/${filename}` });
      } catch (err) {
        const code = (err as NodeJS.ErrnoException)?.code;
        if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
          return NextResponse.json(
            { error: "Image disk uploads are unavailable on read-only serverless hosting; use a hosted image URL or object storage." },
            { status: 503 }
          );
        }
        throw err;
      }
    }
  } catch {
    return NextResponse.json({ error: "File upload failed" }, { status: 500 });
  }
}
