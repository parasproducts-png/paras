"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useState } from "react";
import { RiCheckboxCircleLine, RiLoader4Line, RiSendPlaneLine } from "@remixicon/react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ContactFormClient({ whatsappNumber }: { whatsappNumber: string }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Paras Products,\nName: ${name}\nCompany: ${company}\nCity: ${city}\nRequirement: ${message || "B2B quotation enquiry"}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "quote", name, company, email, phone, city, quantity, message }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || "Unable to submit enquiry.");
      else setDone(true);
    } catch {
      setError("Network error. Please use WhatsApp or direct email.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-success-bg p-10 text-center">
        <RiCheckboxCircleLine className="mx-auto h-12 w-12 text-success" />
        <h2 className="mt-4 text-2xl font-bold text-ink">Enquiry submitted</h2>
        <p className="mx-auto mt-2 max-w-[46ch] text-[15px] text-ink-2">
          Our sales desk will reply with formal pricing and dispatch availability.
        </p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6 gap-2 px-6 text-[14px]">
          <WhatsAppIcon />
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card space-y-5 p-7 sm:p-9">
      <h2 className="text-2xl font-bold text-ink">Request a quotation</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[13px] font-semibold text-ink">
          Full name
          <input required name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="field-input mt-1.5" />
        </label>
        <label className="block text-[13px] font-semibold text-ink">
          Company or press name
          <input required name="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organisation" className="field-input mt-1.5" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[13px] font-semibold text-ink">
          Email address
          <input required name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="field-input mt-1.5" />
        </label>
        <label className="block text-[13px] font-semibold text-ink">
          Phone or WhatsApp
          <input required name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" className="field-input mt-1.5" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[13px] font-semibold text-ink">
          City or state
          <input name="city" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Delivery location" className="field-input mt-1.5" />
        </label>
        <label className="block text-[13px] font-semibold text-ink">
          Estimated volume
          <input name="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="200 kg or monthly contract" className="field-input mt-1.5" />
        </label>
      </div>

      <label className="block text-[13px] font-semibold text-ink">
        Products, SKUs, or shade details
        <textarea required name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="List products, substrates, press details, or Ink Matching Centre references" className="field-input mt-1.5" />
      </label>

      {error && <p role="alert" className="rounded-xl bg-danger-bg px-3.5 py-2.5 text-[13px] text-danger">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={loading} className="btn-primary flex-1 gap-2 px-6 text-[14px]">
          {loading ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiSendPlaneLine className="h-4 w-4" />}
          Submit enquiry
        </button>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp gap-2 px-5 text-[14px]">
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
