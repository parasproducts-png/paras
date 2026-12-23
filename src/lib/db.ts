import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { initialDatabase } from "./seed";
import type { Database } from "./types";

const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.NETLIFY
);

const BUNDLED_DATA_DIR = path.join(process.cwd(), "data");
const BUNDLED_DB_PATH = path.join(BUNDLED_DATA_DIR, "db.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "parasink-data");

const DATA_DIR = IS_SERVERLESS ? TMP_DATA_DIR : BUNDLED_DATA_DIR;
const DB_PATH = path.join(DATA_DIR, "db.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

let writeQueue: Promise<void> = Promise.resolve();

function mergeWithDefaults(parsed: Partial<Database>): Database {
  return {
    categories: parsed.categories ?? initialDatabase.categories,
    brands: parsed.brands ?? initialDatabase.brands,
    products: parsed.products ?? initialDatabase.products,
    documents: parsed.documents ?? initialDatabase.documents,
    events: parsed.events ?? initialDatabase.events,
    enquiries: parsed.enquiries ?? initialDatabase.enquiries,
    settings: {
      ...initialDatabase.settings,
      ...(parsed.settings ?? {}),
      inkKitchen: {
        ...initialDatabase.settings.inkKitchen,
        ...(parsed.settings?.inkKitchen ?? {}),
      },
    },
  };
}

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

export async function readDb(): Promise<Database> {
  const candidates =
    DB_PATH === BUNDLED_DB_PATH ? [DB_PATH] : [DB_PATH, BUNDLED_DB_PATH];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw) as Partial<Database>;
      return mergeWithDefaults(parsed);
    } catch {
      // Missing or unreadable file; continue to next candidate
    }
  }

  return structuredClone(initialDatabase);
}

async function writeDbDirect(db: Database): Promise<void> {
  const targets = IS_SERVERLESS
    ? [TMP_DATA_DIR]
    : [DATA_DIR, TMP_DATA_DIR];

  let lastErr: unknown;
  for (const dir of targets) {
    try {
      await ensureDir(dir);
      const targetPath = path.join(dir, "db.json");
      const tempPath = `${targetPath}.${Date.now()}.tmp`;
      await fs.writeFile(tempPath, JSON.stringify(db, null, 2), "utf-8");
      await fs.rename(tempPath, targetPath);
      return;
    } catch (err) {
      lastErr = err;
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code !== "EROFS" && code !== "EACCES" && code !== "EPERM") {
        throw err;
      }
    }
  }
  throw lastErr;
}

export async function mutateDb<T>(updater: (db: Database) => T | Promise<T>): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await readDb();
    result = await updater(db);
    await writeDbDirect(db);
  };
  writeQueue = writeQueue.then(run, run);
  await writeQueue;
  return result;
}

export function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}
