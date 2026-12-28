"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { RiArrowRightUpLine, RiCheckLine, RiFileCopyLine, RiRestartLine, RiSunLine } from "@remixicon/react";
import { hexToRgb, hsvToRgb, rgbToCmyk, rgbToHex, rgbToHsv, type HSV } from "@/lib/color";
import { buildWhatsAppUrl } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";

const presets = [
  { name: "Imperial navy", code: "PMS 289 C", hex: "#0B1F3A" },
  { name: "Antique gold", code: "PMS 872 C", hex: "#C9A14E" },
  { name: "Deep violet", code: "PMS 2685 C", hex: "#5B21B6" },
  { name: "Ruby packaging", code: "PMS 200 C", hex: "#A61B38" },
  { name: "Process cyan", code: "ISO 2846-C", hex: "#0284C7" },
];

function preset(index: number) {
  const shade = presets[index];
  return { ...rgbToHsv(hexToRgb(shade.hex)), ...shade };
}

// Use the selected colour's relative luminance for readable swatch labels.
function foreground(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const linear = (n: number) => n <= 10 ? n / 3294.6 : ((n / 255 + .055) / 1.055) ** 2.4;
  return .2126 * linear(r) + .7152 * linear(g) + .0722 * linear(b) > .179 ? "#000" : "#fff";
}

export function ShadeExplorer({ whatsappNumber }: { whatsappNumber: string }) {
  const [shade, setShade] = useState(() => preset(1));
  const [feedback, setFeedback] = useState({ key: "", text: "" });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const { h, s, v, hex, name, code } = shade;
  const rgb = hexToRgb(hex);
  const cmyk = rgbToCmyk(rgb);
  const angle = (210 - h) * Math.PI / 180;
  const full = rgbToHex(hsvToRgb({ h, s, v: 100 }));
  const formats = [
    ["HEX", hex],
    ["RGB", `${rgb.r}, ${rgb.g}, ${rgb.b}`],
    ["CMYK", `${cmyk.c}% ${cmyk.m}% ${cmyk.y}% ${cmyk.k}%`],
  ];

  function custom(hsv: HSV) {
    const value = rgbToHex(hsvToRgb(hsv));
    setShade({ ...hsv, hex: value, code: value, name: "Custom shade" });
    setFeedback({ key: "", text: "" });
  }

  function pick(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 2 - 1;
    const y = (e.clientY - rect.top) / rect.height * 2 - 1;
    const radius = Math.min(1, Math.hypot(x, y));
    custom({
      h: radius < .005 ? h : (210 - Math.atan2(x, -y) * 180 / Math.PI + 360) % 360,
      s: radius < .005 ? 0 : radius * 100,
      v,
    });
  }

  async function copy(key: string, value: string) {
    let text = "Copied";
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      text = "Copy failed";
    }
    window.clearTimeout(timer.current);
    setFeedback({ key, text });
    timer.current = window.setTimeout(() => setFeedback({ key: "", text: "" }), 1600);
  }

  function choose(index: number) {
    setFeedback({ key: "", text: "" });
    setShade(preset(index));
  }

  return (
    <div className="shade-explorer">
      <div className="shade-toolbar">
        <h3>Colour wheel</h3>
        <button type="button" onClick={() => choose(1)}><RiRestartLine size={16} /> Reset</button>
      </div>
      <div className="shade-workspace">
        <div className="shade-picker">
          <div className="spectrum-frame">
            <div className="spectrum-wheel" role="slider" tabIndex={0}
              aria-label="Hue and saturation" aria-valuemin={0} aria-valuemax={360}
              aria-valuenow={Math.round(h)} aria-valuetext={`Hue ${Math.round(h)} degrees, saturation ${Math.round(s)} percent`}
              aria-describedby="wheel-guide"
              onPointerDown={e => {
                if (!e.isPrimary || e.button !== 0) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                pick(e);
              }}
              onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) pick(e); }}
              onKeyDown={e => {
                const step = e.shiftKey ? 10 : 1;
                const changes: Record<string, Partial<HSV>> = {
                  ArrowRight: { h: (h + step) % 360 }, ArrowLeft: { h: (h + 360 - step) % 360 },
                  ArrowUp: { s: Math.min(100, s + step) }, ArrowDown: { s: Math.max(0, s - step) },
                  Home: { h: 0 }, End: { h: 359 },
                };
                if (!changes[e.key]) return;
                e.preventDefault();
                custom({ h, s, v, ...changes[e.key] });
              }}
            >
              <span className="spectrum-handle" style={{
                left: `${(50 + Math.sin(angle) * s / 2).toFixed(3)}%`,
                top: `${(50 - Math.cos(angle) * s / 2).toFixed(3)}%`,
                backgroundColor: hex,
              }} />
            </div>
          </div>
          <p id="wheel-guide" className="shade-guide">Drag to choose a colour<span className="sr-only">. Left and right adjust hue. Up and down adjust saturation.</span></p>
          <label className="shade-light">
            <RiSunLine size={18} /><span className="sr-only">Brightness</span>
            <input type="range" min="0" max="100" value={v}
              onChange={e => custom({ h, s, v: e.target.valueAsNumber })}
              style={{ backgroundImage: `linear-gradient(90deg, #000, ${full})` }} />
            <span>{v}%</span>
          </label>
        </div>

        <div className="shade-results">
          <div className="shade-sample" style={{ backgroundColor: hex, color: foreground(hex) }}>
            <span>{code}</span>
            <strong>{name}</strong>
          </div>
          <div className="shade-values">
            {formats.map(([key, value]) => (
              <button key={key} type="button" aria-label={`Copy ${key} ${value}`}
                onClick={() => copy(key, value)}>
                <span>{key}</span>
                <b>{feedback.key === key ? feedback.text : value}</b>
                {feedback.key === key && feedback.text === "Copied" ? <RiCheckLine size={16} /> : <RiFileCopyLine size={16} />}
              </button>
            ))}
            <span className="sr-only" role="status">{feedback.key} {feedback.text}</span>
          </div>
          <div className="shade-presets" role="group" aria-label="Preset shades">
            {presets.map((sw, i) => (
              <button type="button" key={sw.code} title={sw.name} aria-label={sw.name}
                aria-pressed={code === sw.code} onClick={() => choose(i)}>
                <span style={{ backgroundColor: sw.hex, color: foreground(sw.hex) }}>
                  {code === sw.code && <RiCheckLine size={17} />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="shade-actions">
        <Link href={`/ink-kitchen?shade=${encodeURIComponent(code)}&hex=${encodeURIComponent(hex)}`}
          className="btn-primary gap-2 px-5">Open 8-format studio <RiArrowRightUpLine size={18} /></Link>
        <a className="btn-secondary gap-2 px-5" target="_blank" rel="noopener noreferrer"
          href={buildWhatsAppUrl(whatsappNumber, `Hello Paras Ink Matching Centre, can you match this shade? ${name} (${code === hex ? hex : code + ", " + hex}).`)}>
          <WhatsAppIcon /> Send shade on WhatsApp
        </a>
      </div>
    </div>
  );
}

