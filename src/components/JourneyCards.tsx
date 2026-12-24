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
  "var(--color-magenta)",
  "var(--color-cyan)",
  "var(--color-yellow)",
  "var(--color-violet)",
] as const;

const TAPE_TILTS = ["-5deg", "4deg", "-3deg", "6deg", "-4deg"] as const;

export function JourneyCards({
  steps,
  ariaLabel,
  id,
}: {
  steps: JourneyStep[];
  ariaLabel: string;
  id?: string;
}) {
  const colsClass =
    steps.length === 5
      ? "sm:grid-cols-2 lg:grid-cols-5"
      : steps.length === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ol
      id={id}
      aria-label={ariaLabel}
      className={`swatch-cards grid grid-cols-2 ${colsClass}`}
    >
      {steps.map((step, i) => {
        const Icon = ICONS[step.icon];
        const pigment = PIGMENTS[i % PIGMENTS.length];
        const tapeTilt = TAPE_TILTS[i % TAPE_TILTS.length];
        return (
          <li
            key={step.marker}
            className="swatch-card-slot"
            style={{
              ["--card-pigment" as string]: pigment,
              ["--tape-tilt" as string]: tapeTilt,
            }}
          >
            <article className="swatch-card">
              <span aria-hidden="true" className="swatch-tape" />
              <div className="swatch-inner">
                <div className="flex items-start justify-between gap-2">
                  <span className="swatch-marker font-mono tabular-nums">
                    {step.marker}
                  </span>
                  <span className="swatch-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                </div>
                <h3 className="swatch-title">{step.title}</h3>
                <p className="swatch-desc">{step.description}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
