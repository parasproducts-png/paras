"use client";

import { useEffect, useState } from "react";
import { RiPhoneLine } from "@remixicon/react";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import { useTheme } from "./Theme";

export function FloatingContactRail({
  whatsappNumber,
  phoneRaw,
}: {
  whatsappNumber: string;
  phoneRaw: string;
}) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cleanPhone = whatsappNumber.replace(/\D/g, "");

  return (
    <>
      <a
        href={`tel:${phoneRaw}`}
        aria-label="Call Paras Products directly"
        title="Call Paras Products"
        className="contact-rail fixed bottom-[88px] right-6 z-[200] flex h-12 w-12 items-center justify-center rounded-full border border-rule-strong bg-paper-2 text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <RiPhoneLine className="h-5 w-5" aria-hidden="true" />
      </a>
      {mounted && (
        <FloatingWhatsApp
          phoneNumber={cleanPhone}
          accountName="Paras Products"
          avatar="/icon.svg"
          statusMessage="Where Chemistry meets creativity."
          chatMessage="Hello! Need printing ink specifications, shade matching, or a bulk quotation? Send us a message here."
          placeholder="Type your enquiry..."
          darkMode={theme === "dark"}
          allowClickAway
          allowEsc
          notification={false}
          buttonStyle={{
            right: "20px",
            bottom: "20px",
            width: "56px",
            height: "56px",
            zIndex: 210,
          }}
          chatboxStyle={{
            right: "20px",
            bottom: "88px",
            zIndex: 220,
          }}
        />
      )}
    </>
  );
}
