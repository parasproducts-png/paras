"use client";

import { useMemo, useState } from "react";
import { RiDownloadLine, RiFileTextLine, RiSearchLine } from "@remixicon/react";
import type { TechnicalDocument } from "@/lib/types";

const TYPES = ["All", "Catalogue", "TDS", "MSDS", "Brochure", "Guide"] as const;

export function ResourcesClient({ documents }: { documents: TechnicalDocument[] }) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents.filter((d) => {
      if (activeType !== "All" && d.type !== activeType) return false;
      if (q) {
        return `${d.title} ${d.code} ${d.description} ${d.type}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [documents, query, activeType]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="surface-card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <RiSearchLine className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            aria-label="Search documents"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search catalogue, TDS, MSDS or code"
            className="field-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveType(t)}
              className={activeType === t ? "btn-primary min-h-[38px] px-4 text-[13px]" : "btn-secondary min-h-[38px] px-4 text-[13px]"}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((doc) => (
          <article key={doc.id} className="surface-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-[13px] text-muted">
                <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                  <RiFileTextLine className="h-4 w-4" />
                  {doc.type}
                </span>
                <span className="font-mono text-[12px]">{doc.code}</span>
              </div>
              <h2 className="mt-3 text-[19px] font-semibold text-ink">{doc.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{doc.description}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-rule pt-4">
              <span className="text-[13px] text-muted">
                Updated {doc.updatedAt}, {doc.fileSizeLabel}
              </span>
              <a
                href={`/api/documents/${doc.id}/download`}
                className="btn-primary min-h-[40px] gap-1.5 px-4 text-[13px]"
              >
                <RiDownloadLine className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
