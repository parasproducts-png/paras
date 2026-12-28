"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  RiArrowRightUpLine,
  RiCloseLine,
  RiPhoneLine,
  RiSendPlaneFill,
  RiWhatsappLine,
} from "@remixicon/react";
import { buildWhatsAppUrl } from "@/lib/utils";

const QUICK_ENQUIRIES = [
  {
    label: "Request bulk quotation",
    message:
      "Hello Paras Products, I would like to request a B2B bulk quotation for printing inks and pressroom materials.",
  },
  {
    label: "Paras Ink Matching Centre",
    message:
      "Hello Paras Products, I need custom Pantone / shade matching at Paras Ink Matching Centre.",
  },
  {
    label: "Product catalogue & TDS PDFs",
    message:
      "Hello Paras Products, please share your latest product catalogue and technical datasheets (TDS/MSDS).",
  },
  {
    label: "Government Tender enquiry",
    message:
      "Hello Paras Products, I would like to enquire regarding a Government Tender supply requirement.",
  },
];

function formatDisplayNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function FloatingContactRail({
  whatsappNumber,
  phoneRaw,
}: {
  whatsappNumber: string;
  phoneRaw: string;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cleanPhone = whatsappNumber.replace(/\D/g, "") || "917587653077";
  const displayPhone = formatDisplayNumber(cleanPhone);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const message =
      draft.trim() ||
      "Hello Paras Products, I would like to enquire about your printing inks and pressroom consumables.";
    const url = buildWhatsAppUrl(cleanPhone, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setDraft("");
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="wa-rail">
      {/* Direct Phone Button — cleanly stacked above WhatsApp */}
      <a
        href={`tel:${phoneRaw}`}
        aria-label="Call Paras Products directly"
        title="Call Paras Products"
        className="wa-phone-fab"
      >
        <RiPhoneLine size={20} aria-hidden="true" />
      </a>

      {/* Custom WhatsApp Panel — instant one-tap options + working message composer */}
      {open && (
        <section
          id="whatsapp-enquiry-panel"
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp quick enquiry"
          className="wa-panel"
        >
          <header className="wa-panel-header">
            <div className="flex min-w-0 items-center gap-3">
              <div className="wa-avatar" aria-hidden="true">
                <img
                  src="/icon.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-bold leading-tight">
                  Paras Products
                </p>
                <p className="truncate text-[12px] opacity-90">
                  Where Chemistry meets creativity.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="wa-close-btn"
            >
              <RiCloseLine size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="wa-panel-body">
            <div className="wa-greeting">
              <p className="text-[12px] font-semibold text-accent">
                Paras Products ({displayPhone})
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink">
                Choose a quick enquiry to open WhatsApp immediately, or type your own message below.
              </p>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {QUICK_ENQUIRIES.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(cleanPhone, item.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="wa-quick-btn"
                >
                  <span>{item.label}</span>
                  <RiArrowRightUpLine size={16} aria-hidden="true" className="shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSend} className="wa-panel-footer">
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Or type a custom message..."
              aria-label="Type a WhatsApp enquiry message"
              className="wa-input"
            />
            <button
              type="submit"
              aria-label="Send on WhatsApp"
              title="Send on WhatsApp"
              className="wa-send-btn"
            >
              <RiSendPlaneFill size={18} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* WhatsApp Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close WhatsApp enquiry" : "Open WhatsApp enquiry"}
        aria-expanded={open}
        aria-controls="whatsapp-enquiry-panel"
        title="WhatsApp enquiry"
        className="wa-fab"
      >
        {open ? (
          <RiCloseLine size={24} aria-hidden="true" />
        ) : (
          <RiWhatsappLine size={26} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
