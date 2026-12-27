import {
  RiArchiveLine,
  RiClipboardLine,
  RiFlagLine,
  RiFlaskLine,
  RiGlobalLine,
  RiScanLine,
  RiSparklingLine,
  RiStackLine,
  RiTestTubeLine,
} from "@remixicon/react";

export type JourneyIconName =
  | "Flag"
  | "Globe"
  | "FlaskConical"
  | "Layers"
  | "Sparkles"
  | "ClipboardCheck"
  | "Beaker"
  | "ScanEye"
  | "PackageCheck";

export interface JourneyStep {
  marker: string;
  title: string;
  description: string;
  icon: JourneyIconName;
}

const ICONS = {
  Flag: RiFlagLine,
  Globe: RiGlobalLine,
  FlaskConical: RiFlaskLine,
  Layers: RiStackLine,
  Sparkles: RiSparklingLine,
  ClipboardCheck: RiClipboardLine,
  Beaker: RiTestTubeLine,
  ScanEye: RiScanLine,
  PackageCheck: RiArchiveLine,
} as const;

const PIGMENTS = [
  "var(--color-cyan)",
  "var(--color-violet)",
  "var(--color-magenta)",
  "var(--color-success)",
  "var(--color-yellow)",
] as const;

export function JourneyCards({
  steps,
  ariaLabel,
  id,
}: {
  steps: JourneyStep[];
  ariaLabel: string;
  id?: string;
}) {
  return (
    <div className="tl-board">
      <div aria-hidden="true" data-tl-spine className="tl-spine" />
      <ol id={id} aria-label={ariaLabel} className="tl-list">
        {steps.map((step, i) => {
          const Icon = ICONS[step.icon];
          const pigment = PIGMENTS[i % PIGMENTS.length];
          const side = i % 2 === 0 ? "left" : "right";
          const progressPct = Math.round(((i + 1) / Math.max(steps.length, 1)) * 100);
          const displayMarker = /^\d{1,2}$/.test(step.marker)
            ? `${step.marker.padStart(2, "0")}.`
            : step.marker;

          return (
            <li
              key={step.marker}
              data-aos={side === "left" ? "tl-left" : "tl-right"}
              className={`tl-item tl-item-${side}`}
              style={{
                ["--tl-pigment" as string]: pigment,
                ["--tl-progress" as string]: `${progressPct}%`,
                ["--tl-delay" as string]: `${Math.min(i * 60, 240)}ms`,
              }}
            >
              <span aria-hidden="true" className="tl-connector" />
              <span aria-hidden="true" className="tl-node" />

              <article className="tl-card">
                <div className="flex items-start justify-between gap-3">
                  <span className="tl-marker font-mono tabular-nums">
                    {displayMarker}
                  </span>
                  <span className="tl-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                </div>

                <h3 className="tl-title">{step.title}</h3>
                <p className="tl-desc">{step.description}</p>

                <div className="tl-footer" aria-hidden="true">
                  <span className="tl-bar-track">
                    <span className="tl-bar-fill" />
                  </span>
                  <span className="tl-bar-tick" />
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
