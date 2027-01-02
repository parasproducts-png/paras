import type { Category } from "./types";
import { safeImageSrc } from "./utils";

// Upgrade the original shared images without overriding custom category photos.
const defaults = new Map([
  ["inks-and-varnish", "cat-offset-inks"],
  ["rubber-blankets", "cat-pressroom"],
  ["ctp-plates", "cat-uv-inks"],
  ["packaging-adhesives-hotmelt", "cat-liquid-inks"],
  ["stitching-wire", "cat-pressroom"],
  ["plotter-paper-roll", "cat-print-media"],
  ["thermal-lamination-roll", "cat-print-media"],
  ["pet-pp-films", "cat-print-media"],
  ["digital-stickers-allied-products", "hero-inks"],
  ["backlit-laser-inkjet-label-face-films", "cat-print-media"],
  ["other", "cat-offset-inks"],
]);

export function divisionImage({ slug, image }: Pick<Category, "slug" | "image">) {
  const oldName = defaults.get(slug);
  const src = oldName && image === `/images/${oldName}.jpg`
    ? `/images/divisions/${slug}.webp`
    : safeImageSrc(image);
  const key = /^\/images\/divisions\/([a-z-]+)\.webp$/.exec(src)?.[1];
  if (!key || !defaults.has(key)) return { src };
  return {
    src,
    srcSet: `/images/divisions/small/${key}.webp 384w, /images/divisions/medium/${key}.webp 768w, ${src} 1152w`,
    sizes: "(min-width: 1440px) 440px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc(50vw - 36px), calc(50vw - 22px)",
  };
}
