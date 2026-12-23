"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useState, useEffect } from "react";
import { RiCloseLine, RiCheckboxCircleLine, RiSendPlaneLine, RiLoader4Line } from "@remixicon/react";
import { buildWhatsAppUrl } from "@/lib/utils";

export interface QuoteTarget {
  productId?: string;
  productName?: string;
  productSku?: string;
  indicativeMrpShown?: string;
}

export function QuoteModal({
  open,
  onClose,
  target,
  whatsappNumber,
}: {
  open: boolean;
  onClose: () => void;
  target?: QuoteTarget | null;
  whatsappNumber: string;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      setError("");
      setSuccess(false);
      if (target?.productName) {
        setMessage(
          `Requesting B2B quotation for ${target.productName}${
            target.productSku ? ` (${target.productSku})` : ""
          }. Please share volume rates, TDS, and dispatch timeline.`
        );
      } else {
        setMessage("");
      }
    }
  }, [open, target]);

  if (!open) return null;

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Paras Products, I am requesting a quote:\n` +
      (target?.productName ? `Product: ${target.productName} (${target.productSku || ""})\n` : "") +
      (quantity ? `Quantity: ${quantity}\n` : "") +
      (company ? `Company: ${company}\n` : "") +
      (message || "Please share your best B2B quotation.")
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
          type: "quote",
          name,
          company,
          email,
          phone,
          city,
          quantity,
          message,
          productId: target?.productId,
          productName: target?.productName,
          productSku: target?.productSku,
          indicativeMrpShown: target?.indicativeMrpShown,
        }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || "Could not submit quotation request.");
      else setSuccess(true);
    } catch {
      setError("Network error. Please contact us on WhatsApp or by phone.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center bg-scrim p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="surface-card relative max-h-[92vh] w-full max-w-xl overflow-y-auto">
        <div className="flex items-start justify-between border-b border-rule px-6 py-5">
          <div>
            <h2 id="quote-modal-title" className="text-xl font-semibold text-ink">
              Request custom quotation
            </h2>
            {target?.productName && (
              <p className="mt-1 text-[13px] text-muted">
                {target.productName}
                {target.productSku ? `, ${target.productSku}` : ""}
                {target.indicativeMrpShown ? `, est. ${target.indicativeMrpShown}` : ""}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation form"
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink"
          >
            <RiCloseLine className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="py-6 text-center">
              <RiCheckboxCircleLine className="mx-auto h-12 w-12 text-success" />
              <h3 className="mt-4 text-lg font-semibold text-ink">Quotation request received</h3>
              <p className="mt-2 text-[15px] text-ink-2">
                Our sales desk will reply with formal pricing, GST breakup, and dispatch lead time.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp gap-2 px-5 text-[14px]">
                  <WhatsAppIcon />
                  Continue on WhatsApp
                </a>
                <button type="button" onClick={onClose} className="btn-secondary px-5 text-[14px]">
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Your name
                  <input required name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field-input mt-1.5" placeholder="Full name" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Company or press name
                  <input required name="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className="field-input mt-1.5" placeholder="Organisation name" />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Business email
                  <input required name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field-input mt-1.5" placeholder="you@company.com" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Phone or WhatsApp
                  <input required name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="field-input mt-1.5" placeholder="+91" />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-ink">
                  Estimated quantity
                  <input name="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="field-input mt-1.5" placeholder="100 kg or 2 drums" />
                </label>
                <label className="block text-[13px] font-semibold text-ink">
                  Delivery city
                  <input name="city" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} className="field-input mt-1.5" placeholder="City or state" />
                </label>
              </div>

              <label className="block text-[13px] font-semibold text-ink">
                Requirement details
                <textarea required name="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="field-input mt-1.5" placeholder="Substrate, press type, shade codes, or pack size" />
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-danger-bg px-3.5 py-2.5 text-[13px] text-danger">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button type="submit" disabled={loading} className="btn-primary flex-1 gap-2 px-5 text-[14px]">
                  {loading ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiSendPlaneLine className="h-4 w-4" />}
                  Submit request
                </button>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary gap-2 px-4 text-[14px]">
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
              <p className="text-[12px] text-muted">
                No online payment is collected on this enquiry desk.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
