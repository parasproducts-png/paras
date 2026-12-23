"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useState } from "react";
import { RiCheckboxCircleLine, RiLoader4Line, RiPaletteLine, RiSendPlaneLine } from "@remixicon/react";
import { buildWhatsAppUrl } from "@/lib/utils";

const QUICK_SHADES = [
  { label: "PMS 2685 C", hex: "#5B21B6" },
  { label: "PMS 872 C (Gold)", hex: "#C9A14E" },
  { label: "PMS 289 C", hex: "#0B1F3A" },
  { label: "PMS 186 C", hex: "#C8102E" },
  { label: "PMS 300 C", hex: "#005EB8" },
  { label: "PMS 348 C", hex: "#00843D" },
];

export function InkKitchenComposer({
  whatsappNumber,
  initialShade = "PMS 872 C",
  initialHex = "#C9A14E",
}: {
  whatsappNumber: string;
  initialShade?: string;
  initialHex?: string;
}) {
  const [shadeRef, setShadeRef] = useState(initialShade);
  const [shadeHex, setShadeHex] = useState(initialHex);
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

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Paras Ink Kitchen, I need a custom shade formulation:\nShade ref: ${shadeRef} (${shadeHex})\nSystem: ${finishType}\nSubstrate: ${substrate}\nQuantity: ${quantity}\n${message}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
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
          message: message || `Custom shade match request for ${shadeRef} on ${substrate} (${finishType}).`,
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

  return (
    <div className="surface-card overflow-hidden">
      <div className="border-b border-rule px-6 py-5 sm:px-8">
        <div className="flex items-center gap-2 text-[14px] font-semibold text-accent">
          <RiPaletteLine className="h-4 w-4" />
          Custom shade composer
        </div>
        <h2 className="mt-1 text-2xl font-bold text-ink">
          Request an Ink Kitchen formulation
        </h2>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div
            className="flex h-52 flex-col justify-between rounded-xl p-5"
            style={{ backgroundColor: shadeHex }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-scrim px-2.5 py-1 font-mono text-[12px] text-ink">
                {shadeRef || "Custom shade"}
              </span>
              <span className="rounded-md bg-paper px-2.5 py-1 font-mono text-[12px] text-ink">
                {shadeHex.toUpperCase()}
              </span>
            </div>
            <div className="w-fit rounded-lg bg-scrim px-2.5 py-1">
              <p className="text-[18px] font-semibold text-ink drop-shadow">{finishType}</p>
              <p className="text-[13px] text-ink/90 drop-shadow">{substrate}</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[13px] text-muted">Quick reference swatches</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_SHADES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setShadeRef(s.label);
                    setShadeHex(s.hex);
                  }}
                  className="btn-secondary min-h-[36px] gap-2 px-3 text-[12px]"
                >
                  <span className="h-3 w-3 rounded-full border border-rule-strong" style={{ backgroundColor: s.hex }} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <label className="mt-4 flex items-center gap-3 rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-[13px] text-ink-2">
            <input
              type="color"
              value={shadeHex}
              onChange={(e) => setShadeHex(e.target.value)}
              className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent"
            />
            <span>Pick visual approximation colour</span>
          </label>
        </div>

        <div className="lg:col-span-7">
          {done ? (
            <div className="rounded-2xl bg-success-bg p-8 text-center">
              <RiCheckboxCircleLine className="mx-auto h-12 w-12 text-success" />
              <h3 className="mt-4 text-xl font-semibold text-ink">Shade brief logged</h3>
              <p className="mx-auto mt-2 max-w-[46ch] text-[15px] text-ink-2">
                Our Ink Kitchen has received your brief for <strong className="text-ink">{shadeRef}</strong>. We will follow up with drawdown timing and pricing.
              </p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6 gap-2 px-6 text-[14px] whitespace-nowrap">
                <WhatsAppIcon />
                WhatsApp reference
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Pantone or shade reference
                  <input required name="shadeRef" value={shadeRef} onChange={(e) => setShadeRef(e.target.value)} placeholder="PMS 289 C" className="field-input mt-1.5" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Ink system or finish
                  <select name="finishType" value={finishType} onChange={(e) => setFinishType(e.target.value)} className="field-input mt-1.5">
                    <option>Gloss offset</option>
                    <option>Matte offset</option>
                    <option>LED-UV or UV curable</option>
                    <option>Low-migration carton</option>
                    <option>Flexo or gravure liquid</option>
                    <option>Metallic or screen</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Target substrate
                  <input name="substrate" value={substrate} onChange={(e) => setSubstrate(e.target.value)} className="field-input mt-1.5" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Batch quantity
                  <input name="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="field-input mt-1.5" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Your name
                  <input required name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field-input mt-1.5" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Company
                  <input required name="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className="field-input mt-1.5" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Email
                  <input required name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field-input mt-1.5" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Phone or WhatsApp
                  <input required name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="field-input mt-1.5" />
                </label>
              </div>
              <label className="block text-[13px] font-semibold text-ink">
                Additional notes
                <textarea name="message" rows={2} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Lightfastness, coating, rub resistance, or press model" className="field-input mt-1.5" />
              </label>

              {error && <p role="alert" className="rounded-xl bg-danger-bg px-3.5 py-2.5 text-[13px] text-danger">{error}</p>}

              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={loading} className="btn-primary flex-1 gap-2 px-5 text-[14px]">
                  {loading ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiSendPlaneLine className="h-4 w-4" />}
                  Submit shade request
                </button>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp gap-2 px-5 text-[14px]">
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
