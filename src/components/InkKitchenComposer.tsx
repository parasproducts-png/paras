"use client";

import { useMemo, useRef, useState } from "react";
import {
  RiCheckLine,
  RiCheckboxCircleLine,
  RiFileCopyLine,
  RiLoader4Line,
  RiPaletteLine,
  RiSendPlaneLine,
  RiSipLine,
} from "@remixicon/react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  cmykToRgb,
  hexToRgb,
  hslToRgb,
  hsvToRgb,
  hwbToRgb,
  isLightColor,
  labToRgb,
  normalizeHex,
  oklchToRgb,
  rgbToCmyk,
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
  rgbToHwb,
  rgbToLab,
  rgbToOklch,
} from "@/lib/color";
import { buildWhatsAppUrl } from "@/lib/utils";

type EyeDropperInstance = { open: () => Promise<{ sRGBHex: string }> };
type EyeDropperCtor = new () => EyeDropperInstance;

type ColorFormat = "HEX" | "RGB" | "CMYK" | "HSL" | "HSV" | "LAB" | "OKLCH" | "HWB";
const FORMAT_TABS: ColorFormat[] = ["CMYK", "HEX", "RGB", "HSL", "HSV", "LAB", "OKLCH", "HWB"];

const QUICK_SHADES = [
  { label: "PMS 2685 C", hex: "#5B21B6" },
  { label: "PMS 872 C (Gold)", hex: "#C9A14E" },
  { label: "PMS 289 C", hex: "#0B1F3A" },
  { label: "PMS 186 C", hex: "#C8102E" },
  { label: "PMS 300 C", hex: "#005EB8" },
  { label: "PMS 348 C", hex: "#00843D" },
];

// Segmented 24-hue × 9-ring radial tint wheel matching the reference specimen
const WHEEL_WEDGES = 24;
const WHEEL_RINGS = 9;
const WHEEL_CENTER = 150;
const INNER_CORE = 16;
const OUTER_R = 144;

function wedgePath(r0: number, r1: number, a0Deg: number, a1Deg: number): string {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x0 = WHEEL_CENTER + r0 * Math.cos(rad(a0Deg));
  const y0 = WHEEL_CENTER + r0 * Math.sin(rad(a0Deg));
  const x1 = WHEEL_CENTER + r1 * Math.cos(rad(a0Deg));
  const y1 = WHEEL_CENTER + r1 * Math.sin(rad(a0Deg));
  const x2 = WHEEL_CENTER + r1 * Math.cos(rad(a1Deg));
  const y2 = WHEEL_CENTER + r1 * Math.sin(rad(a1Deg));
  const x3 = WHEEL_CENTER + r0 * Math.cos(rad(a1Deg));
  const y3 = WHEEL_CENTER + r0 * Math.sin(rad(a1Deg));
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r1.toFixed(2)} ${r1.toFixed(2)} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L${x3.toFixed(2)} ${y3.toFixed(2)} A${r0.toFixed(2)} ${r0.toFixed(2)} 0 0 0 ${x0.toFixed(2)} ${y0.toFixed(2)} Z`;
}

function SegmentedColorWheel({
  hex,
  brightness,
  onPick,
}: {
  hex: string;
  brightness: number;
  onPick: (nextHex: string, label: string) => void;
}) {
  const cells = useMemo(() => {
    const out: { key: string; d: string; fill: string; label: string; h: number; s: number }[] = [];
    const ringStep = (OUTER_R - INNER_CORE) / WHEEL_RINGS;
    const wedgeStep = 360 / WHEEL_WEDGES;
    for (let r = 0; r < WHEEL_RINGS; r++) {
      const r0 = INNER_CORE + r * ringStep;
      const r1 = r0 + ringStep + 0.35; // slight overlap prevents hairline gaps
      const sat = Math.round(((r + 1) / WHEEL_RINGS) * 100);
      for (let w = 0; w < WHEEL_WEDGES; w++) {
        // Hue 210° at top rotating counter-clockwise smoothly through cyan, green, yellow, red, magenta, violet, blue
        const hue = Math.round(((205 - w * wedgeStep) % 360 + 360) % 360);
        const rgb = hsvToRgb({ h: hue, s: sat, v: brightness });
        const fill = rgbToHex(rgb);
        out.push({
          key: `${r}-${w}`,
          d: wedgePath(r0, r1, w * wedgeStep - 0.18, (w + 1) * wedgeStep + 0.18),
          fill,
          label: `Hue ${hue}°, saturation ${sat}%, value ${brightness}% (${fill})`,
          h: hue,
          s: sat,
        });
      }
    }
    return out;
  }, [brightness]);

  // Position reticle over the active color's hue & saturation
  const activeHsv = rgbToHsv(hexToRgb(hex));
  const reticleR = INNER_CORE + (activeHsv.s / 100) * (OUTER_R - INNER_CORE);
  const angleDeg = 205 - activeHsv.h;
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const rx = WHEEL_CENTER + reticleR * Math.cos(rad);
  const ry = WHEEL_CENTER + reticleR * Math.sin(rad);
  const lightActive = isLightColor(hex);

  return (
    <div className="ik-wheel-wrap">
      <svg
        viewBox="0 0 300 300"
        className="ik-wheel"
        role="group"
        aria-label="Interactive segmented radial colour wheel"
      >
        {cells.map((cell) => (
          <path
            key={cell.key}
            d={cell.d}
            fill={cell.fill}
            onClick={() => onPick(cell.fill, `Wheel H${cell.h} S${cell.s}`)}
            className="ik-wheel-cell"
            role="button"
            tabIndex={-1}
            aria-label={cell.label}
          />
        ))}
        {/* Pure white center core */}
        <circle
          cx={WHEEL_CENTER}
          cy={WHEEL_CENTER}
          r={INNER_CORE + 0.6}
          fill="#FFFFFF"
          onClick={() => onPick("#FFFFFF", "White base")}
          className="ik-wheel-cell"
          role="button"
          tabIndex={-1}
          aria-label="White base (#FFFFFF)"
        />
        {/* Active shade reticle */}
        <circle
          cx={rx}
          cy={ry}
          r="9"
          fill={hex}
          stroke={lightActive ? "#18181B" : "#FFFFFF"}
          strokeWidth="2.8"
          className="ik-wheel-reticle"
        />
      </svg>
    </div>
  );
}

function ChannelSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  return (
    <div className="ik-channel">
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <span className="font-semibold text-ink">{label}</span>
        <div className="flex items-center gap-1">
          <input
            type="number"
            aria-label={label}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
            }}
            className="ik-num-input font-mono tabular-nums"
          />
          {unit && <span className="w-4 text-[11px] text-muted">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ik-slider"
      />
    </div>
  );
}

export function InkKitchenComposer({
  whatsappNumber,
  initialShade = "PMS 872 C",
  initialHex = "#C9A14E",
}: {
  whatsappNumber: string;
  initialShade?: string;
  initialHex?: string;
}) {
  const safeInitial = normalizeHex(initialHex) || "#C9A14E";
  const [shadeRef, setShadeRef] = useState(initialShade);
  const [shadeHex, setShadeHex] = useState(safeInitial);
  const [hexDraft, setHexDraft] = useState(safeInitial);
  const [activeTab, setActiveTab] = useState<ColorFormat>("CMYK");
  const [brightness, setBrightness] = useState(() => rgbToHsv(hexToRgb(safeInitial)).v || 100);
  const [copiedKey, setCopiedKey] = useState<ColorFormat | null>(null);
  const [dropperActive, setDropperActive] = useState(false);
  const [dropperNote, setDropperNote] = useState<string>("");
  const nativePickerRef = useRef<HTMLInputElement>(null);
  const [eyeDropperSupported, setEyeDropperSupported] = useState(false);

  const [finishType, setFinishType] = useState("Gloss offset");
  const [substrate, setSubstrate] = useState("Coated art card or FBB");
  const [quantity, setQuantity] = useState("5 kg trial batch");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleOpenDropper = async () => {
    setDropperNote("");
    const w = typeof window !== "undefined"
      ? (window as unknown as { EyeDropper?: EyeDropperCtor })
      : undefined;
    if (w?.EyeDropper) {
      setEyeDropperSupported(true);
      setDropperActive(true);
      try {
        const dropper = new w.EyeDropper();
        const result = await dropper.open();
        if (result?.sRGBHex) {
          const picked = normalizeHex(result.sRGBHex);
          if (picked) {
            applyHex(picked, `Sampled ${picked}`);
            setDropperNote(`Sampled ${picked}`);
            window.setTimeout(() => setDropperNote(""), 2200);
          }
        }
      } catch (err) {
        // User pressing Escape throws AbortError — keep quiet
        if (err instanceof DOMException && err.name === "AbortError") {
          setDropperNote("");
        } else {
          nativePickerRef.current?.click();
        }
      } finally {
        setDropperActive(false);
      }
      return;
    }
    setDropperNote("Screen dropper not supported here — opened colour picker.");
    window.setTimeout(() => setDropperNote(""), 2600);
    nativePickerRef.current?.click();
  };

  const rgb = useMemo(() => hexToRgb(shadeHex), [shadeHex]);
  const cmyk = useMemo(() => rgbToCmyk(rgb), [rgb]);
  const hsl = useMemo(() => rgbToHsl(rgb), [rgb]);
  const hsv = useMemo(() => rgbToHsv(rgb), [rgb]);
  const lab = useMemo(() => rgbToLab(rgb), [rgb]);
  const oklch = useMemo(() => rgbToOklch(rgb), [rgb]);
  const hwb = useMemo(() => rgbToHwb(rgb), [rgb]);

  const applyHex = (nextHex: string, nextRef?: string, syncBrightness = true) => {
    const valid = normalizeHex(nextHex);
    if (!valid) return;
    setShadeHex(valid);
    setHexDraft(valid);
    if (syncBrightness) {
      setBrightness(Math.max(15, rgbToHsv(hexToRgb(valid)).v));
    }
    if (nextRef) setShadeRef(nextRef);
  };

  const applyRgb = (nextRgb: { r: number; g: number; b: number }) => {
    applyHex(rgbToHex(nextRgb));
  };

  const readouts: { key: ColorFormat; label: string; value: string }[] = [
    { key: "HEX", label: "HEX", value: shadeHex },
    { key: "CMYK", label: "CMYK", value: `${cmyk.c}% ${cmyk.m}% ${cmyk.y}% ${cmyk.k}%` },
    { key: "RGB", label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { key: "HSL", label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { key: "HSV", label: "HSV", value: `${hsv.h}° ${hsv.s}% ${hsv.v}%` },
    { key: "LAB", label: "CIE L*a*b*", value: `${lab.l} ${lab.a} ${lab.b}` },
    { key: "OKLCH", label: "OKLCH", value: `${oklch.l}% ${oklch.c} ${oklch.h}` },
    { key: "HWB", label: "HWB", value: `${hwb.h}° ${hwb.w}% ${hwb.b}%` },
  ];

  const specSummary = readouts.map((r) => `${r.label}: ${r.value}`).join(" | ");

  const copyFormat = async (key: ColorFormat, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Paras Ink Matching Centre, I need a custom shade formulation:\nShade ref: ${shadeRef}\n${specSummary}\nSystem: ${finishType}\nSubstrate: ${substrate}\nQuantity: ${quantity}\n${message}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const fullMessage = [
        message.trim() || `Custom shade match request for ${shadeRef} on ${substrate} (${finishType}).`,
        `Colour specs — ${specSummary}`,
      ].join("\n");

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "ink-kitchen",
          name,
          company,
          email,
          phone,
          quantity,
          shadeRef,
          shadeHex,
          finishType,
          substrate,
          message: fullMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || "Could not submit shade request.");
      else setDone(true);
    } catch {
      setError("Network error. Please reach us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const isLight = isLightColor(shadeHex);

  return (
    <div className="surface-card overflow-hidden">
      <div className="pigment-header border-b border-rule px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[14px] font-semibold text-accent">
              <RiPaletteLine className="h-4 w-4" aria-hidden="true" />
              Interactive colour wheel and multi-format studio
            </div>
            <h2 className="mt-1 text-2xl font-bold text-ink">
              Request an Ink Matching Centre formulation
            </h2>
          </div>
          <span className="text-[13px] font-medium text-muted">
            8 colour formats synced live
          </span>
        </div>
      </div>

      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
        {/* Left: Color wheel (~50% page width on desktop) + live swatch + multi-format controls */}
        <div className="min-w-0 space-y-6 lg:col-span-6">
          {/* Full-column radial colour wheel */}
          <div className="flex flex-col items-center">
            <SegmentedColorWheel
              hex={shadeHex}
              brightness={brightness}
              onPick={(picked, label) => applyHex(picked, label, false)}
            />
            <div className="mt-4 w-full max-w-[460px]">
              <div className="flex items-center justify-between text-[12.5px] text-muted">
                <span>Value / depth</span>
                <span className="font-mono tabular-nums text-ink">{brightness}%</span>
              </div>
              <input
                type="range"
                aria-label="Colour wheel brightness value"
                min={15}
                max={100}
                value={brightness}
                onChange={(e) => {
                  const nextV = Number(e.target.value);
                  setBrightness(nextV);
                  const nextHex = rgbToHex(hsvToRgb({ h: hsv.h, s: hsv.s, v: nextV }));
                  applyHex(nextHex, undefined, false);
                }}
                className="ik-slider mt-1"
              />
            </div>
          </div>

          {/* Compact live swatch + real Eyedropper & native picker row */}
          <div className="grid gap-3 sm:grid-cols-12 sm:items-stretch">
            <div
              className="shade-preview flex min-h-[84px] flex-col justify-between rounded-2xl p-3.5 transition-colors sm:col-span-7"
              style={{ backgroundColor: shadeHex }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-scrim px-2 py-0.5 font-mono text-[11.5px] text-ink">
                  {shadeRef || "Custom shade"}
                </span>
                <span className="rounded-md bg-scrim px-2 py-0.5 font-mono text-[11.5px] font-semibold tabular-nums text-ink">
                  {shadeHex}
                </span>
              </div>
              <div className="mt-2 w-fit rounded-lg bg-scrim px-2.5 py-1">
                <p className="text-[12.5px] font-semibold leading-tight text-ink">
                  {finishType} <span className="font-normal text-ink-2">· {substrate}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 sm:col-span-5">
              <button
                type="button"
                onClick={handleOpenDropper}
                disabled={dropperActive}
                aria-pressed={dropperActive}
                title="Pick any colour directly from your screen"
                className="btn-primary min-h-[42px] w-full gap-2 px-3.5 text-[13px]"
              >
                <RiSipLine className="h-4 w-4 shrink-0" aria-hidden="true" />
                {dropperActive ? "Sampling…" : "Eyedropper"}
              </button>

              <label className="flex min-h-[40px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-rule bg-paper px-3 py-1.5 text-[12.5px] text-ink-2 transition-colors hover:border-rule-strong">
                <span className="flex items-center gap-2">
                  <input
                    ref={nativePickerRef}
                    type="color"
                    aria-label="Open native colour picker"
                    value={shadeHex}
                    onChange={(e) => applyHex(e.target.value, shadeRef)}
                    className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <span>Colour picker</span>
                </span>
                <span
                  className="font-mono text-[11px] font-semibold tabular-nums"
                  style={{ color: isLight ? "var(--color-muted)" : "var(--color-accent)" }}
                >
                  {shadeHex}
                </span>
              </label>

              {dropperNote && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-center text-[11.5px] font-medium text-accent sm:text-left"
                >
                  {dropperNote}
                </p>
              )}
              {!dropperNote && eyeDropperSupported && (
                <span className="sr-only">Screen eyedropper is supported in this browser.</span>
              )}
            </div>
          </div>

          {/* Quick reference swatches */}
          <div>
            <p className="text-[13px] text-muted">Quick reference swatches</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_SHADES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => applyHex(s.hex, s.label)}
                  className={
                    shadeHex === s.hex.toUpperCase()
                      ? "btn-primary min-h-[36px] gap-2 px-3 text-[12px]"
                      : "btn-secondary min-h-[36px] gap-2 px-3 text-[12px]"
                  }
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-rule-strong"
                    style={{ backgroundColor: s.hex }}
                  />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Multi-format interactive editor */}
          <div className="luminous-panel p-4 sm:p-5">
            <div
              role="tablist"
              aria-label="Colour input format"
              className="ik-tabs"
            >
              {FORMAT_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={activeTab === tab ? "ik-tab ik-tab-active" : "ik-tab"}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-4">
              {activeTab === "HEX" && (
                <label className="block text-[13px] font-semibold text-ink">
                  HEX code
                  <input
                    value={hexDraft}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHexDraft(val);
                      const valid = normalizeHex(val);
                      if (valid) {
                        setShadeHex(valid);
                        setBrightness(Math.max(15, rgbToHsv(hexToRgb(valid)).v));
                      }
                    }}
                    onBlur={() => setHexDraft(shadeHex)}
                    placeholder="#C9A14E"
                    className="field-input mt-1.5 font-mono"
                  />
                </label>
              )}

              {activeTab === "CMYK" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <ChannelSlider label="Cyan (C)" value={cmyk.c} min={0} max={100} unit="%" onChange={(c) => applyRgb(cmykToRgb({ ...cmyk, c }))} />
                  <ChannelSlider label="Magenta (M)" value={cmyk.m} min={0} max={100} unit="%" onChange={(m) => applyRgb(cmykToRgb({ ...cmyk, m }))} />
                  <ChannelSlider label="Yellow (Y)" value={cmyk.y} min={0} max={100} unit="%" onChange={(y) => applyRgb(cmykToRgb({ ...cmyk, y }))} />
                  <ChannelSlider label="Black / Key (K)" value={cmyk.k} min={0} max={100} unit="%" onChange={(k) => applyRgb(cmykToRgb({ ...cmyk, k }))} />
                </div>
              )}

              {activeTab === "RGB" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Red (R)" value={rgb.r} min={0} max={255} onChange={(r) => applyRgb({ ...rgb, r })} />
                  <ChannelSlider label="Green (G)" value={rgb.g} min={0} max={255} onChange={(g) => applyRgb({ ...rgb, g })} />
                  <ChannelSlider label="Blue (B)" value={rgb.b} min={0} max={255} onChange={(b) => applyRgb({ ...rgb, b })} />
                </div>
              )}

              {activeTab === "HSL" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Hue (H)" value={hsl.h} min={0} max={360} unit="°" onChange={(h) => applyRgb(hslToRgb({ ...hsl, h }))} />
                  <ChannelSlider label="Saturation (S)" value={hsl.s} min={0} max={100} unit="%" onChange={(s) => applyRgb(hslToRgb({ ...hsl, s }))} />
                  <ChannelSlider label="Lightness (L)" value={hsl.l} min={0} max={100} unit="%" onChange={(l) => applyRgb(hslToRgb({ ...hsl, l }))} />
                </div>
              )}

              {activeTab === "HSV" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Hue (H)" value={hsv.h} min={0} max={360} unit="°" onChange={(h) => applyRgb(hsvToRgb({ ...hsv, h }))} />
                  <ChannelSlider label="Saturation (S)" value={hsv.s} min={0} max={100} unit="%" onChange={(s) => applyRgb(hsvToRgb({ ...hsv, s }))} />
                  <ChannelSlider label="Value (V)" value={hsv.v} min={0} max={100} unit="%" onChange={(v) => { setBrightness(Math.max(15, v)); applyRgb(hsvToRgb({ ...hsv, v })); }} />
                </div>
              )}

              {activeTab === "LAB" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Lightness (L*)" value={lab.l} min={0} max={100} step={0.5} onChange={(l) => applyRgb(labToRgb({ ...lab, l }))} />
                  <ChannelSlider label="Green–Red (a*)" value={lab.a} min={-128} max={127} step={0.5} onChange={(a) => applyRgb(labToRgb({ ...lab, a }))} />
                  <ChannelSlider label="Blue–Yellow (b*)" value={lab.b} min={-128} max={127} step={0.5} onChange={(b) => applyRgb(labToRgb({ ...lab, b }))} />
                </div>
              )}

              {activeTab === "OKLCH" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Lightness (L)" value={oklch.l} min={0} max={100} step={0.5} unit="%" onChange={(l) => applyRgb(oklchToRgb({ ...oklch, l }))} />
                  <ChannelSlider label="Chroma (C)" value={oklch.c} min={0} max={0.4} step={0.005} onChange={(c) => applyRgb(oklchToRgb({ ...oklch, c }))} />
                  <ChannelSlider label="Hue (H)" value={oklch.h} min={0} max={360} unit="°" onChange={(h) => applyRgb(oklchToRgb({ ...oklch, h }))} />
                </div>
              )}

              {activeTab === "HWB" && (
                <div className="grid gap-3.5 sm:grid-cols-3">
                  <ChannelSlider label="Hue (H)" value={hwb.h} min={0} max={360} unit="°" onChange={(h) => applyRgb(hwbToRgb({ ...hwb, h }))} />
                  <ChannelSlider label="Whiteness (W)" value={hwb.w} min={0} max={100} unit="%" onChange={(w) => applyRgb(hwbToRgb({ ...hwb, w }))} />
                  <ChannelSlider label="Blackness (B)" value={hwb.b} min={0} max={100} unit="%" onChange={(b) => applyRgb(hwbToRgb({ ...hwb, b }))} />
                </div>
              )}
            </div>
          </div>

          {/* All-format copyable live readout grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {readouts.map((r) => {
              const copied = copiedKey === r.key;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => copyFormat(r.key, r.value)}
                  className="ik-readout"
                  title={`Copy ${r.label} value`}
                >
                  <span className="flex items-center justify-between gap-1 text-[11px] font-semibold text-muted">
                    <span>{r.label}</span>
                    {copied ? (
                      <RiCheckLine size={13} className="text-success" aria-hidden="true" />
                    ) : (
                      <RiFileCopyLine size={12} aria-hidden="true" />
                    )}
                  </span>
                  <span className="mt-1 block truncate font-mono text-[11.5px] font-semibold tabular-nums text-ink">
                    {copied ? "Copied" : r.value}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Formulation request form */}
        <div className="min-w-0 lg:col-span-6">
          {done ? (
            <div className="rounded-2xl bg-success-bg p-8 text-center">
              <RiCheckboxCircleLine className="mx-auto h-12 w-12 text-success" />
              <h3 className="mt-4 text-xl font-semibold text-ink">Shade brief logged</h3>
              <p className="mx-auto mt-2 max-w-[46ch] text-[15px] text-ink-2">
                Our Ink Matching Centre has received your brief for <strong className="text-ink">{shadeRef}</strong> ({shadeHex}). We will follow up with drawdown timing and pricing.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-6 gap-2 px-6 text-[14px] whitespace-nowrap"
              >
                <WhatsAppIcon />
                WhatsApp reference
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Pantone or shade reference
                  <input
                    required
                    name="shadeRef"
                    value={shadeRef}
                    onChange={(e) => setShadeRef(e.target.value)}
                    placeholder="PMS 289 C"
                    className="field-input mt-1.5"
                  />
                </label>
                <div className="block text-[13px] font-semibold text-ink">
                  <label htmlFor="ik-form-hex">HEX code</label>
                  <div className="relative mt-1.5 flex items-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 h-4 w-4 rounded border border-rule-strong"
                      style={{ backgroundColor: shadeHex }}
                    />
                    <input
                      id="ik-form-hex"
                      required
                      name="shadeHex"
                      value={hexDraft}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        setHexDraft(val);
                        const valid = normalizeHex(val);
                        if (valid) {
                          setShadeHex(valid);
                          setBrightness(Math.max(15, rgbToHsv(hexToRgb(valid)).v));
                        }
                      }}
                      onBlur={() => setHexDraft(shadeHex)}
                      placeholder="#C9A14E"
                      className="field-input pl-9 pr-10 font-mono uppercase tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => copyFormat("HEX", shadeHex)}
                      title="Copy HEX code"
                      aria-label="Copy HEX code"
                      className="absolute right-2 rounded-md p-1.5 text-muted transition-colors hover:text-accent"
                    >
                      {copiedKey === "HEX" ? (
                        <RiCheckLine className="h-4 w-4 text-success" aria-hidden="true" />
                      ) : (
                        <RiFileCopyLine className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Ink system or finish
                  <select
                    name="finishType"
                    value={finishType}
                    onChange={(e) => setFinishType(e.target.value)}
                    className="field-input ik-select mt-1.5"
                  >
                    <option>Gloss offset</option>
                    <option>Matte offset</option>
                    <option>LED-UV or UV curable</option>
                    <option>Low-migration carton</option>
                    <option>Flexo or gravure liquid</option>
                    <option>Metallic or screen</option>
                  </select>
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Target substrate
                  <input
                    name="substrate"
                    value={substrate}
                    onChange={(e) => setSubstrate(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Batch quantity
                  <input
                    name="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  CMYK equivalent
                  <input
                    readOnly
                    value={`${cmyk.c}% ${cmyk.m}% ${cmyk.y}% ${cmyk.k}%`}
                    aria-label="Calculated CMYK equivalent"
                    className="field-input mt-1.5 cursor-default bg-paper-2 font-mono tabular-nums text-ink-2"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Your name
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Company
                  <input
                    required
                    name="company"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Email
                  <input
                    required
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Phone or WhatsApp
                  <input
                    required
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="field-input mt-1.5"
                  />
                </label>
              </div>
              <label className="block text-[13px] font-semibold text-ink">
                Additional notes
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Lightfastness, coating, rub resistance, or press model"
                  className="field-input mt-1.5"
                />
              </label>

              <p className="rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-[12px] leading-relaxed text-muted">
                Submitted specs will include all converted formats (HEX, CMYK, RGB, HSL, HSV, CIE L*a*b*, OKLCH, and HWB) for spectrophotometric verification.
              </p>

              {error && (
                <p role="alert" className="rounded-xl bg-danger-bg px-3.5 py-2.5 text-[13px] text-danger">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" disabled={loading} className="btn-primary flex-1 gap-2 px-5 text-[14px]">
                  {loading ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiSendPlaneLine className="h-4 w-4" />}
                  Submit shade request
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp gap-2 px-5 text-[14px]"
                >
                  <WhatsAppIcon />
                  WhatsApp lab
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
