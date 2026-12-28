"use client";

import { ThemeToggle } from "@/components/Theme";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RiArrowRightSLine, RiPhoneLine } from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/ink-kitchen", label: "Ink Matching Centre" },
  { href: "/partners", label: "Partners" },
  { href: "/resources", label: "Catalogues" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);
  const toggleMenu = () => setOpen((prev) => !prev);

  // Close drawer when switching to desktop breakpoint
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll & handle Escape while menu is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Paras Products, I would like to enquire about your printing inks and B2B materials."
  );

  return (
    <>
    <header className="sticky top-0 z-[300] w-full border-b border-rule bg-scrim backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6 xl:px-8">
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
                  active ? "font-semibold text-ink" : "text-ink-2 hover:text-ink"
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
            className="btn-primary min-h-[36px] whitespace-nowrap px-4 text-[13px]"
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

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-drawer"
            aria-expanded={open}
            onClick={toggleMenu}
            className={cn(
              "hamburger-btn inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink xl:hidden",
              open && "is-open"
            )}
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-line hamburger-line-1" />
              <span className="hamburger-line hamburger-line-2" />
              <span className="hamburger-line hamburger-line-3" />
            </span>
          </button>
        </div>
      </div>
    </header>

      {/* Conventional cross-browser mobile slide-over drawer (sibling of header so backdrop-blur never traps fixed positioning) */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!open}
        className={cn("mobile-drawer xl:hidden", open && "is-open")}
      >
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
        <aside className="mobile-drawer-panel">
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-rule px-4 sm:h-[72px]">
            <Link href="/" aria-label="Paras Products home" onClick={closeMenu}>
              <BrandMark />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="hamburger-btn is-open inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule-strong text-ink hover:bg-paper-3"
            >
              <span className="hamburger-box" aria-hidden="true">
                <span className="hamburger-line hamburger-line-1" />
                <span className="hamburger-line hamburger-line-2" />
                <span className="hamburger-line hamburger-line-3" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li
                    key={item.href}
                    className="mobile-nav-item"
                    style={{ ["--nav-idx" as string]: idx }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                      tabIndex={open ? 0 : -1}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 text-[15.5px] transition-colors",
                        active
                          ? "bg-paper-3 font-semibold text-ink"
                          : "text-ink-2 hover:bg-paper-3 hover:text-ink"
                      )}
                    >
                      <span>{item.label}</span>
                      <RiArrowRightSLine
                        size={18}
                        aria-hidden="true"
                        className={active ? "text-accent" : "text-muted"}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-2.5 border-t border-rule px-4 py-4">
            <p className="text-[12px] text-muted">
              Delivery across India. Govt Tenders accepted.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${settings.phoneRaw}`}
                onClick={closeMenu}
                tabIndex={open ? 0 : -1}
                className="btn-secondary min-h-[42px] gap-1.5 px-3 text-[13.5px]"
              >
                <RiPhoneLine className="h-4 w-4 text-accent" aria-hidden="true" />
                Call desk
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                tabIndex={open ? 0 : -1}
                className="btn-primary min-h-[42px] gap-1.5 px-3 text-[13.5px]"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
