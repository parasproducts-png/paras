"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useState } from "react";
import { RiChatQuoteLine, RiPhoneLine } from "@remixicon/react";
import { QuoteModal } from "./QuoteModal";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ProductDetailActions({
  productId,
  productName,
  productSku,
  indicativeMrpShown,
  whatsappNumber,
  phoneRaw,
}: {
  productId: string;
  productName: string;
  productSku: string;
  indicativeMrpShown?: string;
  whatsappNumber: string;
  phoneRaw: string;
}) {
  const [open, setOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Paras Products, I would like a B2B quotation for:\nProduct: ${productName}\nSKU: ${productSku}${
      indicativeMrpShown ? `\nShown indicative MRP: ${indicativeMrpShown}` : ""
    }\nPlease share bulk pricing, TDS and dispatch timeline.`
  );

  return (
    <div id="quote" className="mt-6 space-y-3">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-primary w-full gap-2 px-6 text-[14px]"
      >
        <RiChatQuoteLine className="h-4 w-4" />
        Request custom quotation
      </button>

      <div className="grid grid-cols-2 gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp gap-2 px-4 text-[14px]"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={`tel:${phoneRaw}`}
          className="btn-secondary gap-2 px-4 text-[14px]"
        >
          <RiPhoneLine className="h-4 w-4 text-accent" />
          Call desk
        </a>
      </div>

      <QuoteModal
        open={open}
        onClose={() => setOpen(false)}
        target={{ productId, productName, productSku, indicativeMrpShown }}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
