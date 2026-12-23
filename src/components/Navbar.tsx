"use client";

import { ThemeToggle } from "@/components/Theme";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RiArrowRightSLine, RiMenuLine, RiPhoneLine, RiCloseLine } from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/ink-kitchen", label: "Ink Kitchen" },
  { href: "/partners", label: "Partners" },
  { href: "/resources", label: "Catalogues" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const closeMenu = () => drawer.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) drawer.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I would like to enquire about your printing inks and B2B materials."
  );

  return (
    <header className="sticky top-0 z-[300] w-full border-b border-rule bg-scrim backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 xl:px-8">
        <Link href="/" aria-label="Paras Products home" className="shrink-0">
          <BrandMark />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "link-glide whitespace-nowrap text-[14px] font-normal transition-colors",
                  active ? "text-ink font-semibold" : "text-ink-2 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center rounded-full border border-rule-strong bg-paper-2 p-1 xl:flex">
          <Link
            href="/contact"
            className="btn-primary min-h-[36px] px-4 text-[13px] whitespace-nowrap"
          >
            Request quote
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-semibold text-ink-2 transition-colors hover:text-ink"
          >
            <WhatsAppIcon /> WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => {
              drawer.current?.showModal();
              setOpen(true);
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink xl:hidden"
          >
            <RiMenuLine size={20} />
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        id="mobile-menu"
        aria-label="Site menu"
        className="mobile-menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="menu-panel">
          <div className="flex min-h-[72px] items-center justify-between border-b border-rule px-4">
            <button
              type="button"
              aria-label="Close menu"
              className="order-last grid size-11 place-items-center rounded-full border border-rule-strong hover:bg-paper-3"
              onClick={closeMenu}
            >
              <RiCloseLine size={20} />
            </button>
            <Link href="/" aria-label="Paras Products home" onClick={closeMenu}>
              <BrandMark />
            </Link>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-3 py-5">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition-colors",
                    active ? "bg-paper-3 text-ink font-semibold" : "text-ink-2 hover:bg-paper-3 hover:text-ink"
                  )}
                >
                  {item.label}
                  <RiArrowRightSLine size={17} className={active ? "text-accent" : "text-muted"} />
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto grid grid-cols-2 gap-2 border-t border-rule px-4 py-5">
            <a href={`tel:${settings.phoneRaw}`} onClick={closeMenu} className="btn-secondary gap-1.5 text-sm">
              <RiPhoneLine className="h-4 w-4 text-accent" />
              Call desk
            </a>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="btn-primary gap-1.5 text-sm">
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
