"use client";

import { useTheme } from "./Theme";

export function BrandMark() {
  const { theme } = useTheme();
  const src = theme === "light" ? "/brands/paras-products-light-bg.svg" : "/brands/paras-products.svg";
  return <img className="paras-logo" src={src} width={139} height={42} alt="Paras Products" />;
}
