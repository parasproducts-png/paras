import type { BrandPartner } from "@/lib/types";

const marks = new Map([
  ["artience-toyo-ink", "artience-toyo-ink.png"],
  ["technova", "technova.jpg"],
  ["polyplex-digiprint", "polyplex-digiprint.png"],
  ["chemline", "chemline.jpg"],
  ["organic-coatings-ltd", "organic-coatings-ltd.jpg"],
  ["deuco-stitch-wire", "deuco-stitch-wire.jpg"],
  ["trising-papers", "trising-papers.png"],
  ["unique-labels", "unique-labels.png"],
  ["jivanjor-packaging-adhesives", "jivanjor-packaging-adhesives.jpg"],
]);

// The adjacent label already supplies the accessible brand name.
export function PartnerLogo({ brand, compact = false }: { brand: BrandPartner; compact?: boolean }) {
  const file = marks.get(brand.slug);
  if (!file) {
    return (
      <span aria-hidden="true" className="grid size-11 place-items-center rounded-lg font-bold text-white"
        style={{ backgroundColor: brand.accentColor || "var(--color-paper-3)" }}>
        {brand.monogram}
      </span>
    );
  }
  return (
    <span className={compact ? "logo-plate logo-compact" : "logo-plate"}>
      <img src={`/brands/${file}`} alt="" width={124} height={48} />
    </span>
  );
}
