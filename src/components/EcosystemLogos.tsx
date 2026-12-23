const ECOSYSTEMS = [
  { name: "HP", src: "/brands/hp.svg", width: 28, height: 28, note: "HP Indigo digital presses" },
  { name: "Canon", src: "/brands/canon.svg", width: 88, height: 20, note: "Production and wide format" },
  { name: "Epson", src: "/brands/epson.svg", width: 78, height: 20, note: "Proofing and inkjet" },
  { name: "Fujifilm", src: "/brands/fujifilm.svg", width: 96, height: 20, note: "Offset and UV systems" },
  { name: "DuPont", src: "/brands/dupont.svg", width: 78, height: 24, note: "Flexo plate workflows" },
  { name: "3M", src: "/brands/3m.svg", width: 48, height: 24, note: "Industrial graphic films" },
  { name: "Adobe", src: "/brands/adobe.svg", width: 26, height: 24, note: "Prepress PDF workflows" },
];

export function EcosystemLogos() {
  return (
    <div className="w-full pt-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 border-t border-rule pt-12 sm:flex-row sm:items-baseline">
          <h3 className="text-[19px] font-semibold text-ink">
            Compatible press and prepress ecosystems
          </h3>
          <p className="text-[13px] text-muted">
            Logos via <a href="https://thesvg.org/" className="link-glide text-ink-2">theSVG</a> for reference only.
          </p>
        </div>
      </div>
      <div className="logo-marquee mt-8 w-full overflow-hidden">
        <div className="logo-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex flex-1">
              {ECOSYSTEMS.map((item) => (
                <li key={item.name} className="ecosystem-logo flex flex-col items-center gap-3 text-center">
                  <span className="logo-plate">
                    <img src={item.src} alt={item.name} width={item.width} height={item.height} />
                  </span>
                  <span className="text-[12px] text-muted">{item.note}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
