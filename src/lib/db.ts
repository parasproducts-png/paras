import { promises as fs } from "node:fs";
import path from "node:path";
import { initialDatabase } from "./seed";
import type { Database } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDirectories() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function readDb(): Promise<Database> {
  await ensureDirectories();
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<Database>;
    // Ensure new fields exist if upgraded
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
  } catch {
    await writeDbDirect(initialDatabase);
    return structuredClone(initialDatabase);
  }
}

async function writeDbDirect(db: Database): Promise<void> {
  await ensureDirectories();
  const tempPath = `${DB_PATH}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(db, null, 2), "utf-8");
  await fs.rename(tempPath, DB_PATH);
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
