import type { Product } from "./types";
import { safeImageSrc } from "./utils";
import catalogue from "./studio-catalogue.json";

type Item = Pick<Product, "image" | "categorySlug" | "slug">;
const originals = new Set(catalogue);

// Several stock records share a photo of a different grade or brand.
// Don't show that label (or link it as the original) on the other products.
function sharedIllustration({ slug }: Item) {
  if (slug.startsWith("chemline-varnish-")) return "pail";
  if (/^(silver|skoller)-plotter/.test(slug)) return "paper";
  if (/^(chromo-|digital-chromo-|umr-usr-)/.test(slug)) return "sheets";
  if (/^(technova-domfount|toyo-chemical-fluence)/.test(slug)) return "powder";
  if (slug.startsWith("optiuv-")) return "metallic";
  if (/^(dic-sovereign|lumacure|toyo-sheetfed|toyo-tk-nxt|toyo-ultragloss)/.test(slug)) return "ink";
  if (/^(apexgrav|hydroflex|toyo-uv-(?!texture-gloss))/.test(slug)) return "pail";
  if (slug.startsWith("toyo-chemical-") && !/^toyo-chemical-(equifount|hyclean|renewfount)/.test(slug)) {
    return "wash";
  }
  if (/^technova-(akron-diamond|artemas|amber|ultrawash|uv-|econofount|superfount)/.test(slug)) return "wash";
  if (/^technova-(glaze|blanket-vitaliser|calkleen|deepkleen|instakleen|novadelete|ctp-processor|elite-|starplus|unifin|developer)/.test(slug)) {
    return "bottle";
  }
}

// Only substitute the bundled fallback pictures. Admin uploads always take priority.
function illustration({ image, categorySlug, slug }: Item) {
  switch (image) {
    case "/images/cat-print-media.jpg":
      if (slug.includes("masterbatch")) return "granules";
      if (categorySlug === "thermal-lamination-roll") return "film";
      return /plotter|banner|canvas|poster/.test(slug) ? "paper" : "sheets";
    case "/images/cat-pressroom.jpg":
      if (slug.includes("tape")) return "tape";
      if (slug.includes("wash")) return "wash";
      if (categorySlug === "stitching-wire") return "wire";
      return categorySlug === "rubber-blankets" ? "blanket" : "film";
    case "/images/cat-liquid-inks.jpg":
      if (/^(aquashield-|chemline-quikbarrier-)/.test(slug)) return "pail";
      return slug.includes("inkjet") ? "inkjet" : "adhesive";
    case "/images/cat-uv-inks.jpg":
      if (categorySlug === "ctp-plates") return "plates";
      return slug.includes("inkjet") ? "inkjet" : "ink";
  }
}

export function productImage(product: Item) {
  const original = safeImageSrc(product.image);
  const bundled = originals.has(original);
  const substitute = bundled && sharedIllustration(product);
  const name = bundled
    ? substitute || original.slice("/images/catalogue/".length, -4)
    : illustration(product);
  if (!name) return { src: original };
  const src = `/images/studio/${name}.webp`;
  return {
    src,
    srcSet: `/images/studio/small/${name}.webp 256w, ${src} 576w`,
    reference: bundled && !substitute ? original : undefined,
  };
}
