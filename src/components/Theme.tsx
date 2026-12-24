"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";

type Theme = "light" | "dark";
const ThemeContext = createContext({ theme: "light" as Theme, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ initial, children }: { initial: Theme; children: ReactNode }) {
  const [theme, setTheme] = useState(initial);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.cookie = `paras-theme=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setTheme(next);
  }
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className="theme-toggle grid size-11 shrink-0 place-items-center rounded-full border border-rule-strong text-ink hover:bg-paper-3">
      {theme === "light" ? <RiMoonLine size={19} /> : <RiSunLine size={20} />}
    </button>
  );
}
