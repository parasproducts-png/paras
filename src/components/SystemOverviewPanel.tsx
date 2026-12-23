import Link from "next/link";
import { RiArrowRightUpLine } from "@remixicon/react";
import type { Category } from "@/lib/types";

/**
 * Clean unnested division index (no fake OS window dots, no card-in-card,
 * no purple-pink wash, crisp horizontal hairlines and sentence-case rows).
 */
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
  const indexRows = [
    ...categories.slice(0, 4).map((c, idx) => ({
      num: `0${idx + 1}`,
      label: c.name,
      href: `/products?category=${c.slug}`,
    })),
    { num: "05", label: "Ink Kitchen and colour lab", href: "/ink-kitchen" },
    { num: "06", label: "Catalogues and technical sheets", href: "/resources" },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h2 data-aos="ink-title" className="text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[42px]">
            Print ecosystem
          </h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-ink-2">
            Structured B2B sourcing across inks, curing systems, synthetic media, pressroom consumables, and spectrophotometric colour matching.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-rule pt-6">
            <div>
              <dt className="text-[13px] text-muted">Experience</dt>
              <dd data-count={yearsLabel} className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">
                {yearsLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Core SKUs</dt>
              <dd data-count={`${productCount}+`} className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">
                {productCount}+
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Lab match</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-accent">
                {deltaETarget}
              </dd>
            </div>
          </dl>
        </div>

        <ol data-stagger-group className="divide-y divide-rule border-y border-rule lg:col-span-7">
          {indexRows.map((row) => (
            <li data-stagger-item key={row.num}>
              <Link
                href={row.href}
                className="ink-row group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-paper-2 px-3 -mx-3 rounded-lg"
              >
                <span className="flex items-baseline gap-5">
                  <span className="font-mono text-[13px] tabular-nums text-accent">
                    {row.num}
                  </span>
                  <span className="text-[18px] font-semibold text-ink">
                    {row.label}
                  </span>
                </span>
                <RiArrowRightUpLine className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
