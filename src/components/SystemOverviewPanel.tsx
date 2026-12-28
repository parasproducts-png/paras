"use client";

import { useState } from "react";
import Link from "next/link";
import {
  RiArrowRightUpLine,
  RiDropLine,
  RiFileList3Line,
  RiFlaskLine,
  RiPaletteLine,
  RiSparklingLine,
  RiStackLine,
} from "@remixicon/react";
import type { Category } from "@/lib/types";

interface EcosystemRow {
  num: string;
  label: string;
  description: string;
  href: string;
  pigment: string;
  cta: string;
  icon: typeof RiStackLine;
}

const ROW_PIGMENTS = [
  "var(--color-cyan)",
  "var(--color-magenta)",
  "var(--color-violet)",
  "var(--color-yellow)",
  "var(--color-cyan)",
  "var(--color-accent)",
] as const;

const ROW_ICONS = [
  RiStackLine,
  RiDropLine,
  RiSparklingLine,
  RiPaletteLine,
  RiFlaskLine,
  RiFileList3Line,
] as const;

export function SystemOverviewPanel({
  categories,
  productCount,
  yearsLabel,
  deltaETarget,
}: {
  categories: Category[];
  productCount: number;
  yearsLabel: string;
  deltaETarget: string;
}) {
  const indexRows: EcosystemRow[] = [
    ...categories.slice(0, 4).map((c, idx) => ({
      num: `0${idx + 1}`,
      label: c.name,
      description: c.shortDescription || c.description,
      href: `/products?category=${c.slug}`,
      pigment: ROW_PIGMENTS[idx % ROW_PIGMENTS.length],
      cta: "Browse division",
      icon: ROW_ICONS[idx % ROW_ICONS.length],
    })),
    {
      num: "05",
      label: "Paras Ink Matching Centre",
      description:
        "Custom Pantone spot-colour formulation, substrate drawdowns, and repeatable batch blending.",
      href: "/ink-kitchen",
      pigment: ROW_PIGMENTS[4],
      cta: "Open Ink Matching Centre",
      icon: ROW_ICONS[4],
    },
    {
      num: "06",
      label: "Catalogues and technical sheets",
      description:
        "Download product catalogues, TDS specifications, and MSDS safety sheets as ready PDFs.",
      href: "/resources",
      pigment: ROW_PIGMENTS[5],
      cta: "View library",
      icon: ROW_ICONS[5],
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const active = indexRows[activeIdx] || indexRows[0];
  const ActiveIcon = active.icon;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Sticky overview + live interactive preview */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <h2
            data-aos="ink-title"
            className="text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[42px]"
          >
            Print ecosystem
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-2 sm:text-[16px]">
            Structured B2B sourcing across inks, curing systems, synthetic media, pressroom consumables, and spectrophotometric colour matching.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-rule pt-6 min-[400px]:grid-cols-3 min-[400px]:gap-5">
            <div>
              <dt className="text-[13px] text-muted">Experience</dt>
              <dd
                data-count={yearsLabel}
                className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink sm:text-2xl"
              >
                {yearsLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Core SKUs</dt>
              <dd
                data-count={`${productCount}+`}
                className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink sm:text-2xl"
              >
                {productCount}+
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Lab match</dt>
              <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-accent sm:text-2xl">
                {deltaETarget}
              </dd>
            </div>
          </dl>

          {/* Live contextual preview synced with hovered / focused row (desktop) */}
          <div
            aria-live="polite"
            className="eco-preview mt-8 hidden lg:block"
            style={{ ["--pigment" as string]: active.pigment }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink">
                <ActiveIcon
                  size={18}
                  className="eco-preview-icon shrink-0"
                  aria-hidden="true"
                />
                <span>{active.label}</span>
              </span>
              <span className="font-mono text-[12px] font-semibold tabular-nums eco-preview-num">
                {active.num}
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-2">
              {active.description}
            </p>
            <Link
              href={active.href}
              className="link-glide mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink"
            >
              {active.cta}
              <RiArrowRightUpLine size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Interactive division list */}
        <ol
          data-stagger-group
          className="divide-y divide-rule border-y border-rule lg:col-span-7"
        >
          {indexRows.map((row, idx) => {
            const Icon = row.icon;
            const isActive = activeIdx === idx;
            return (
              <li
                data-stagger-item
                key={row.num}
                style={{ ["--pigment" as string]: row.pigment }}
              >
                <Link
                  href={row.href}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={isActive ? "eco-row eco-row-active ink-row" : "eco-row ink-row"}
                >
                  <span className="eco-row-bar" aria-hidden="true" />
                  <div className="eco-row-body">
                    <span className="eco-row-num font-mono tabular-nums">
                      {row.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="flex items-center gap-2.5">
                        <Icon
                          size={18}
                          className="eco-row-icon shrink-0"
                          aria-hidden="true"
                        />
                        <span className="eco-row-title">{row.label}</span>
                      </span>
                      <p className="eco-row-desc mt-1.5 text-[13.5px] leading-relaxed text-ink-2 lg:hidden">
                        {row.description}
                      </p>
                    </div>
                  </div>
                  <span className="eco-row-arrow" aria-hidden="true">
                    <RiArrowRightUpLine size={20} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
