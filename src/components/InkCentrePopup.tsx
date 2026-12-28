"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RiCloseLine, RiFlaskLine, RiArrowRightUpLine } from "@remixicon/react";

const STORAGE_KEY = "paras-ink-centre-popup-seen";

export function InkCentrePopup({
  turnaroundLabel,
  deltaETarget,
}: {
  turnaroundLabel: string;
  deltaETarget: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // sessionStorage unavailable
    }
    const timer = window.setTimeout(() => setOpen(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ink-popup-title"
      className="fixed inset-0 z-[420] flex items-center justify-center bg-menu-backdrop p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="ink-popup-card relative w-full max-w-md overflow-hidden rounded-2xl border border-rule-strong bg-paper-2 p-6 sm:p-7">
        <span aria-hidden="true" className="ink-popup-accent" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close Ink Matching Centre pop-up"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-paper text-ink-2 transition-colors hover:text-ink"
        >
          <RiCloseLine className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-accent">
          <RiFlaskLine className="h-4 w-4" aria-hidden="true" />
          <span>Established 2027</span>
        </div>

        <h2
          id="ink-popup-title"
          className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[26px]"
        >
          Ink Matching Centre
        </h2>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-2">
          Submit Pantone references, CMYK/HEX targets, or printed press sheets for custom spectrophotometric ink matching.
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-rule py-3.5 text-[13px]">
          <div>
            <dt className="text-[11.5px] text-muted">Turnaround</dt>
            <dd className="mt-0.5 font-mono font-semibold text-ink">{turnaroundLabel}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-muted">Tolerance</dt>
            <dd className="mt-0.5 font-mono font-semibold text-accent">{deltaETarget}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Link
            href="/ink-kitchen"
            onClick={dismiss}
            className="btn-primary flex-1 gap-1.5 px-5 text-[13.5px]"
          >
            Open Ink Matching Centre
            <RiArrowRightUpLine className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="btn-secondary px-4 text-[13px]"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
