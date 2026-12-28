import type { Database } from "./types";

export const initialDatabase: Database = {
  "categories": [
    {
      "id": "cat-inks-varnish",
      "name": "Inks and Varnish",
      "slug": "inks-and-varnish",
      "shortDescription": "Offset, flexo, web, digital, water-based, and UV inks plus gloss/matte varnishes and coatings.",
      "description": "Comprehensive range of sheetfed offset, web-offset, flexo, gravure, digital, water-based (Aqua division), LED-UV inks, metallic spot colours, and overprint varnishes.",
      "image": "/images/cat-offset-inks.jpg",
      "icon": "Layers",
      "order": 1
    },
    {
      "id": "cat-offset-uv-chem",
      "name": "Offset / UV Chemicals",
      "slug": "offset-uv-chemicals",
      "shortDescription": "Fountain solutions, FOGRA-aligned blanket washes, and pressroom maintenance chemistry.",
      "description": "High-performance pressroom chemicals for offset and UV presses engineered to protect rollers, balance ink-water transfer, and reduce wash-up downtime.",
      "image": "/images/cat-pressroom.jpg",
      "icon": "FlaskConical",
      "order": 2
    },
    {
      "id": "cat-rubber-blankets",
      "name": "Rubber Blankets",
      "slug": "rubber-blankets",
      "shortDescription": "Compressible offset and UV printing blankets for sharp dot reproduction and long runs.",
      "description": "Multi-ply compressible rubber blankets built for consistent ink transfer, smash resistance, and stability across Heidelberg, Komori, Roland, and KBA presses.",
      "image": "/images/cat-pressroom.jpg",
      "icon": "ShieldCheck",
      "order": 3
    },
    {
      "id": "cat-ctp-plates",
      "name": "CTP Plates",
      "slug": "ctp-plates",
      "shortDescription": "Thermal and violet Computer-to-Plate imaging plates for commercial and packaging presses.",
      "description": "Precision aluminium CTP offset printing plates delivering high resolution, clean run-length durability, and consistent dot stability on press.",
      "image": "/images/cat-uv-inks.jpg",
      "icon": "Sparkles",
      "order": 4
    },
    {
      "id": "cat-adhesives-hotmelt",
      "name": "Packaging Adhesives & Hotmelt",
      "slug": "packaging-adhesives-hotmelt",
      "shortDescription": "Solventless lamination adhesives, side-pasting emulsions, and industrial hotmelts.",
      "description": "High-bond packaging adhesives, carton pasting emulsions, and hotmelt formulations supporting food-safe flexible lamination and rigid folding cartons.",
      "image": "/images/cat-liquid-inks.jpg",
      "icon": "Droplets",
      "order": 5
    },
    {
      "id": "cat-stitching-wire",
      "name": "Stitching Wire",
      "slug": "stitching-wire",
      "shortDescription": "High-tensile galvanized and flat binding wire spools for saddle stitching and print finishing.",
      "description": "Uniformly coated stitching wire designed for jam-free high-speed binding across books, magazines, catalogues, and commercial print finishing lines.",
      "image": "/images/cat-pressroom.jpg",
      "icon": "Layers",
      "order": 6
    },
    {
      "id": "cat-plotter-roll",
      "name": "Plotter Paper Roll",
      "slug": "plotter-paper-roll",
      "shortDescription": "CAD bond, coated matte, and photo-grade inkjet plotter rolls for wide-format printers.",
      "description": "Smooth-feed plotter paper rolls engineered for crisp architectural drawings, engineering plans, proofing layouts, and wide-format digital print output.",
      "image": "/images/cat-print-media.jpg",
      "icon": "ScrollText",
      "order": 7
    },
    {
      "id": "cat-thermal-lamination",
      "name": "Thermal Lamination Roll",
      "slug": "thermal-lamination-roll",
      "shortDescription": "Gloss, matte, and velvet thermal lamination rolls for cartons, covers, and commercial prints.",
      "description": "Reliable BOPP thermal lamination films providing strong adhesion, scuff resistance, and clean post-press finishing on offset and digital sheets.",
      "image": "/images/cat-print-media.jpg",
      "icon": "ScrollText",
      "order": 8
    },
    {
      "id": "cat-pet-pp-films",
      "name": "PET / PP Films",
      "slug": "pet-pp-films",
      "shortDescription": "Non-tearable coated polyester (PET) and polypropylene (PP) synthetic print substrates.",
      "description": "Waterproof, tear-resistant PET and PP films from Polyplex Corporation Ltd. and partner lines suited for digital presses, menus, tags, ID cards, and industrial labels.",
      "image": "/images/cat-print-media.jpg",
      "icon": "Layers",
      "order": 9
    },
    {
      "id": "cat-digital-stickers",
      "name": "Digital Stickers and Allied Products",
      "slug": "digital-stickers-allied-products",
      "shortDescription": "Self-adhesive digital label stocks, PVC/PET sticker sheets, and allied print media.",
      "description": "Application-ready digital sticker sheets, self-adhesive label rolls, and allied commercial print consumables engineered for sharp toner and inkjet output.",
      "image": "/images/hero-inks.jpg",
      "icon": "Palette",
      "order": 10
    },
    {
      "id": "cat-other",
      "name": "Other",
      "slug": "other",
      "shortDescription": "Allied pressroom essentials, custom specialty consumables, and bespoke sourcing items.",
      "description": "Additional printing, finishing, and industrial consumables sourced on request to support commercial printers and packaging converters.",
      "image": "/images/cat-offset-inks.jpg",
      "icon": "Sparkles",
      "order": 11
    }
  ],
  "brands": [
    {
      "id": "br-artience",
      "name": "artience Toyo Ink",
      "slug": "artience-toyo-ink",
      "origin": "Japan / India",
      "tagline": "Precision Sheetfed, UV & Toluene-Free Liquid Inks",
      "description": "Authorized channel partner since 2002 for Toyo Ink India Pvt. Ltd. (artience Toyo Ink) high-strength offset, web, LED-UV, and toluene-free liquid ink systems.",
      "specialties": [
        "Offset Inks",
        "Gravure & Flexo",
        "LED-UV Curable"
      ],
      "website": "https://artience-toyoinkindia.com/",
      "monogram": "AT",
      "accentColor": "#C8A24D",
      "featured": true
    },
    {
      "id": "br-technova",
      "name": "TechNova Imaging",
      "slug": "technova",
      "origin": "India",
      "tagline": "Digital Print Media & Prepress Consumables",
      "description": "Associated since 2016 in the digital print media segment, supplying NovaLife synthetic substrates, NovaJet wide-format media, and offset chemistry.",
      "specialties": [
        "Digital Media",
        "Label Stocks",
        "Pressroom Chemistry"
      ],
      "website": "https://www.technovaworld.com/",
      "monogram": "TN",
      "accentColor": "#1D4ED8",
      "featured": true
    },
    {
      "id": "br-polyplex",
      "name": "Polyplex Corporation Ltd.",
      "slug": "polyplex-digiprint",
      "origin": "India",
      "tagline": "Non-Tearable Synthetic Films & Specialty Substrates",
      "description": "Associated since 2010 for coated polyester (PET) and polypropylene (PP) synthetic digital print films engineered for tear resistance and crisp adhesion.",
      "specialties": [
        "Saraprint PET",
        "Synthetic Media",
        "Reprographic Films"
      ],
      "website": "https://polyplexdigiprint.com/",
      "monogram": "PD",
      "accentColor": "#0F766E",
      "featured": true
    },
    {
      "id": "br-chemline",
      "name": "Chemline Solutions",
      "slug": "chemline",
      "origin": "India",
      "tagline": "Industrial Adhesives, Hotmelts & Barrier Coatings",
      "description": "Specialty packaging adhesives, side-pasting emulsions, aqueous barrier coatings, and lamination solutions supporting sustainable print conversion.",
      "specialties": [
        "Lamination Adhesives",
        "Barrier Coatings",
        "Hotmelts"
      ],
      "website": "https://chemlineglobal.com/",
      "monogram": "CL",
      "accentColor": "#92400E",
      "featured": true
    },
    {
      "id": "br-organic-coatings",
      "name": "Organic Coatings Ltd",
      "slug": "organic-coatings-ltd",
      "origin": "India",
      "tagline": "Industrial Printing Inks & Specialty Coatings",
      "description": "Added in 2026 to strengthen Paras Products' portfolio of offset, packaging, and specialty coating solutions for commercial printers and converters.",
      "specialties": [
        "Printing Inks",
        "Specialty Coatings",
        "Packaging Solutions"
      ],
      "monogram": "OC",
      "accentColor": "#0F766E",
      "featured": true
    },
    {
      "id": "br-jivanjor",
      "name": "Jivanjor Packaging & Adhesives",
      "slug": "jivanjor-packaging-adhesives",
      "origin": "India",
      "tagline": "Industrial Packaging Adhesives, Hotmelts & Lamination",
      "description": "Authorised channel partner for Jivanjor packaging adhesives, side-pasting emulsions, and hotmelt solutions engineered for cartons and converting lines.",
      "specialties": [
        "Packaging Adhesives",
        "Hotmelt",
        "Carton Pasting"
      ],
      "monogram": "JV",
      "accentColor": "#0F766E",
      "featured": true
    },
    {
      "id": "br-unique-labels",
      "name": "Unique Labels",
      "slug": "unique-labels",
      "origin": "Noida, India",
      "tagline": "Self-Adhesive Digital Stickers & Label Stocks",
      "description": "Authorised channel partner for Unique Labels (uniquelabels.in, Noida), supplying self-adhesive digital sticker sheets, label stocks, and allied print media.",
      "specialties": [
        "Digital Stickers",
        "Label Stocks",
        "Allied Print Media"
      ],
      "website": "https://uniquelabels.in/",
      "monogram": "UL",
      "accentColor": "#1D4ED8",
      "featured": true
    },
    {
      "id": "br-trising",
      "name": "Trising Papers Pvt. Ltd.",
      "slug": "trising-papers",
      "origin": "India",
      "tagline": "Plotter Paper Rolls, Tracing & Specialty Papers",
      "description": "Authorised channel partner for Trising Papers Pvt. Ltd., supplying plotter paper rolls, tracing paper, coated inkjet media, and specialty papers.",
      "specialties": [
        "Plotter Paper Rolls",
        "Tracing Paper",
        "Specialty Media"
      ],
      "website": "https://trisingpaper.com/",
      "monogram": "TP",
      "accentColor": "#6D28D9",
      "featured": true
    },
    {
      "id": "br-deuco",
      "name": "Deuco Stitch Wire",
      "slug": "deuco-stitch-wire",
      "origin": "India",
      "tagline": "Round & Flat Bookbinding Stitching Wire",
      "description": "Authorised channel partner for Deuco stitching wire spools and coils engineered for jam-free commercial saddle stitching, notebooks, and carton finishing.",
      "specialties": [
        "Stitching Wire",
        "Bookbinding",
        "Print Finishing"
      ],
      "website": "https://deuco.com/",
      "monogram": "DS",
      "accentColor": "#B45309",
      "featured": true
    }
  ],
  "products": [
    {
      "id": "prod-01",
      "name": "Toyo UltraGloss Process CMYK Offset Ink",
      "slug": "toyo-ultragloss-process-cmyk-offset-ink",
      "sku": "PP-OFF-101",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "High-density sheetfed process ink set with rapid setting, superior gloss retention, and sharp halftone reproduction.",
      "description": "Engineered for high-speed multi-colour sheetfed presses running coated art paper, matt paper, and folding box board. Delivers balanced ink-water tolerance, minimal dot gain, and fast work-and-turn backup with exceptional rub resistance for commercial catalogues and premium cartons.",
      "image": "/images/cat-offset-inks.jpg",
      "indicativeMrp": 680,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Rough estimate (excl. GST). Final B2B rate varies by shade (K/C/M/Y), order tonnage & press contract.",
      "packSizes": [
        "1 kg Vacuum Can",
        "2.5 kg Can",
        "200 kg Drum (Black)"
      ],
      "substrates": [
        "Coated Art Paper",
        "Art Card",
        "FBB / SBS Carton Board",
        "Matte Paper"
      ],
      "applications": [
        "Commercial Brochures",
        "Luxury Folding Cartons",
        "Coffee-Table Books",
        "Corporate Annual Reports"
      ],
      "features": [
        "Vegetable-oil balanced binder system",
        "Fast setting for immediate post-press folding & die-cutting",
        "ISO 2846-1 compliant process colour gamut",
        "Excellent overnight duct stability (stay-open formulation)"
      ],
      "specs": [
        {
          "label": "Ink Type",
          "value": "Sheetfed Conventional Offset (CMYK)"
        },
        {
          "label": "Tack (400 rpm, 30°C)",
          "value": "8.0 – 9.5"
        },
        {
          "label": "Setting Time (Art Paper)",
          "value": "8 – 12 minutes"
        },
        {
          "label": "Gloss (60° Gardner)",
          "value": "68 – 75 GU"
        },
        {
          "label": "Rub Resistance",
          "value": "High (200+ strokes Sutherland)"
        },
        {
          "label": "Lightfastness (Blue Wool)",
          "value": "Y: 5 | M: 5 | C: 8 | K: 8"
        }
      ],
      "leadTime": "Ready Stock — 24–48 hrs dispatch",
      "featured": true,
      "inStock": true,
      "seoTitle": "Toyo UltraGloss CMYK Offset Ink | Paras Products B2B Supplier",
      "seoDescription": "Buy bulk Toyo UltraGloss sheetfed offset process CMYK inks with technical datasheets, indicative MRP, and fast pan-India B2B dispatch from Paras Products.",
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-02",
      "name": "Low-Migration Carton Offset Ink",
      "slug": "dic-sovereign-low-migration-carton-ink",
      "sku": "PP-OFF-204",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Low-odour, food-packaging compliant sheetfed offset ink formulated for pharma and FMCG secondary cartons.",
      "description": "Developed specifically for food, confectionery, and pharmaceutical carton converters requiring strict odour control and low migration profiles. Offers clean printing across long continuous press runs with consistent colour density.",
      "image": "/images/cat-offset-inks.jpg",
      "indicativeMrp": 940,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Indicative MRP estimate (excl. GST). Custom quotation provided for monthly blanket contracts.",
      "packSizes": [
        "1 kg Can",
        "2.5 kg Can",
        "5 kg Tin"
      ],
      "substrates": [
        "SBS Food Board",
        "FBB Carton Board",
        "Recycled Duplex Board"
      ],
      "applications": [
        "Pharma Cartons",
        "Food & Beverage Packaging",
        "Confectionery Boxes",
        "Cosmetic Cartons"
      ],
      "features": [
        "Low-odour mineral-oil-free formulation",
        "Consistent colour strength at reduced film weights",
        "High stackability with minimal set-off",
        "Compatible with inline aqueous dispersion coatings"
      ],
      "specs": [
        {
          "label": "Compliance",
          "value": "Low-Migration / Low-Odour Secondary Packaging"
        },
        {
          "label": "Binder Base",
          "value": "100% Vegetable Ester System"
        },
        {
          "label": "Drying Mechanism",
          "value": "Absorption + Oxidation"
        },
        {
          "label": "Heat Resistance",
          "value": "Up to 180°C (Foil Stamping Ready)"
        },
        {
          "label": "Press Speed",
          "value": "Up to 18,000 sheets/hr"
        }
      ],
      "leadTime": "2–3 working days",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-03",
      "name": "ApexGrav Toluene-Free Flexible Packaging Ink",
      "slug": "apexgrav-toluene-free-flexible-packaging-ink",
      "sku": "PP-LIQ-301",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "High-bond polyurethane toluene-free rotogravure ink series for PET, BOPP, and snack lamination pouches.",
      "description": "Formulated without toluene or ketone hazards to meet modern food packaging safety norms. Provides superb printability at high press speeds (250–350 m/min) with low solvent retention and strong extrusion & solventless lamination bond strength.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": 420,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Rough estimate for standard process colours (excl. GST). White & metallics quoted separately.",
      "packSizes": [
        "20 kg Pail",
        "25 kg Carboy",
        "180 kg Steel Drum"
      ],
      "substrates": [
        "Corona-Treated PET",
        "BOPP Film",
        "Metallised PET",
        "CPP"
      ],
      "applications": [
        "Snack Pouches",
        "Tea & Spice Laminates",
        "FMCG Sachets",
        "Frozen Food Wrappers"
      ],
      "features": [
        "100% Toluene-free & MEK-free food-safe chemistry",
        "Outstanding lamination bond strength with solventless adhesives",
        "Low retained solvent for odour-critical packaging",
        "Smooth vignette and reverse-print clarity"
      ],
      "specs": [
        {
          "label": "Process",
          "value": "Rotogravure Reverse & Surface Print"
        },
        {
          "label": "Viscosity (Zahn #2)",
          "value": "16 – 19 seconds @ 25°C"
        },
        {
          "label": "Solids Content",
          "value": "30 – 45% (Shade dependent)"
        },
        {
          "label": "Dilution Solvents",
          "value": "Ethyl Acetate / IPA"
        },
        {
          "label": "Press Speed",
          "value": "Up to 350 m/min"
        }
      ],
      "leadTime": "Ready Stock — Standard shades",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-04",
      "name": "HydroFlex Water-Based Corrugated Ink",
      "slug": "hydroflex-water-based-corrugated-ink",
      "sku": "PP-LIQ-318",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "dic-india",
      "shortDescription": "Low-VOC water-based flexographic ink tailored for kraft liners, master cartons, and e-commerce shippers.",
      "description": "Delivers bold solid coverage and crisp barcode readability on recycled kraft, bleached white-top liners, and corrugated boards. Fast drying with excellent wet-rub resistance and clean anilox release.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": 295,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Rough estimate (excl. GST). Drum orders receive tiered bulk pricing.",
      "packSizes": [
        "25 kg Drum",
        "50 kg Drum",
        "200 kg Barrel"
      ],
      "substrates": [
        "Kraft Liner Board",
        "White-Top Corrugated",
        "Test Liner"
      ],
      "applications": [
        "Master Shipper Boxes",
        "E-Commerce Cartons",
        "Paper Carry Bags",
        "Industrial Wrappers"
      ],
      "features": [
        "Eco-conscious water-based low-VOC system",
        "High pH stability reduces press-side adjustments",
        "Excellent barcode edge sharpness",
        "Rapid drying for inline folder-gluers"
      ],
      "specs": [
        {
          "label": "pH Range",
          "value": "8.5 – 9.2"
        },
        {
          "label": "Viscosity (Ford Cup #4)",
          "value": "22 – 28 seconds"
        },
        {
          "label": "Pigment Strength",
          "value": "High (Economical dilution)"
        },
        {
          "label": "Clean-up",
          "value": "Water / Mild alkaline wash"
        }
      ],
      "leadTime": "24–48 hrs dispatch",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-05",
      "name": "LumaCure LED-UV High-Speed Offset Ink",
      "slug": "lumacure-led-uv-high-speed-offset-ink",
      "sku": "PP-UV-402",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Instant-curing LED-UV (385–395 nm) ink designed for non-absorbent plastic films, metallic boards, and tight turnarounds.",
      "description": "Maximise press productivity with zero powder spray and instant dry-to-touch output. Compatible with modern LED-UV curing arrays and H-UV retrofits across commercial and packaging presses.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": 1650,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Indicative MRP estimate (excl. GST). Request quote for complete CMYK + Opaque White kit.",
      "packSizes": [
        "1 kg UV-Shielded Can",
        "2.5 kg Can"
      ],
      "substrates": [
        "Metallised PET Board",
        "PVC / PP Sheets",
        "Uncoated Premium Paper",
        "Synthetic Films"
      ],
      "applications": [
        "Luxury Cosmetic Cartons",
        "Lenticular & PVC Cards",
        "Short-Run Fast-Turn Commercial",
        "Rigid Labels"
      ],
      "features": [
        "Cures instantly under 385 nm & 395 nm LED arrays",
        "Zero ozone emission and lower pressroom heat load",
        "Eliminates anti-set-off spray powder completely",
        "Exceptional scratch and chemical resistance"
      ],
      "specs": [
        {
          "label": "Curing Wavelength",
          "value": "385 nm – 395 nm LED-UV"
        },
        {
          "label": "Energy Requirement",
          "value": "40 – 60 mJ/cm²"
        },
        {
          "label": "Viscosity",
          "value": "Medium-High (High stability)"
        },
        {
          "label": "Shelf Life",
          "value": "12 months (stored < 25°C, dark)"
        }
      ],
      "leadTime": "2–4 working days",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-06",
      "name": "OptiUV High-Opacity Metallic Gold & Silver",
      "slug": "optiuv-high-opacity-metallic-gold-silver",
      "sku": "PP-SPEC-509",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Brilliant mirror-like metallic gold (871/874) and silver (877) specialty inks for luxury packaging and festive editions.",
      "description": "Leafing-grade micro-milled metallic pigments suspended in a high-gloss carrier vehicle to achieve dramatic foil-like brilliance directly on press without hot-foil tooling costs.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": 2150,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Rough estimate for Rich Gold / Silver (excl. GST). Custom metallic Pantone blends via Ink Kitchen.",
      "packSizes": [
        "500 g Tin",
        "1 kg Can",
        "2.5 kg Can"
      ],
      "substrates": [
        "Gloss Art Card",
        "Black Dyed Paper",
        "Laminated Cartons",
        "Synthetic Tags"
      ],
      "applications": [
        "Perfume & Spirits Boxes",
        "Wedding & Festive Editions",
        "Premium Book Jackets",
        "Wine Labels"
      ],
      "features": [
        "Rich bronze/gold brilliance comparable to cold-foil",
        "Smooth transfer with minimal plate piling",
        "Available in Pantone 871–877 references",
        "Custom matched tones available via Paras Ink Kitchen"
      ],
      "specs": [
        {
          "label": "Shade Family",
          "value": "Rich Gold, Pale Gold, Rich Pale, Silver"
        },
        {
          "label": "Pigment Particle",
          "value": "Ultra-fine leafing metallic flake"
        },
        {
          "label": "Overprint Compatibility",
          "value": "Direct gloss/matte coating tested"
        },
        {
          "label": "Recommended Screen / Mesh",
          "value": "Offset / 120–140T Screen"
        }
      ],
      "leadTime": "Ready Stock / Custom mix in 48 hrs",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-07",
      "name": "Saraprint Non-Tearable Digital PET Film",
      "slug": "saraprint-non-tearable-digital-pet-film",
      "sku": "PP-MED-601",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Waterproof, tear-resistant coated polyester sheets engineered for dry-toner laser & HP Indigo production presses.",
      "description": "Dual-side matte coated PET substrate that combines crisp photographic reproduction with extreme mechanical durability. Resists moisture, grease, chemicals, and repeated handling without lamination.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": 1850,
      "mrpUnit": "per 100-sheet pack",
      "showMrp": true,
      "mrpNote": "Estimate for 175 micron (13x19 in) pack, excl. GST. Multiple thicknesses available.",
      "packSizes": [
        "100 Sheets (12×18 in)",
        "100 Sheets (13×19 in)",
        "Custom Roll Slitting"
      ],
      "substrates": [
        "Coated Matte PET Polyester Film"
      ],
      "applications": [
        "Restaurant Menus",
        "Industrial Manuals",
        "Garment Hang Tags",
        "Outdoor Maps & Badges"
      ],
      "features": [
        "100% waterproof, oil-resistant, and tear-proof",
        "Zero-static coating for jam-free high-speed feeding",
        "Superior toner anchorage and fold durability",
        "Printable both sides without curling"
      ],
      "specs": [
        {
          "label": "Micron Options",
          "value": "100 / 125 / 175 / 250 / 350 micron"
        },
        {
          "label": "Finish",
          "value": "Ultra-Smooth Matte White"
        },
        {
          "label": "Press Compatibility",
          "value": "Laser / Dry Toner / HP Indigo"
        },
        {
          "label": "Service Temp",
          "value": "-20°C to +120°C"
        }
      ],
      "leadTime": "Ready Stock — Same/Next day dispatch",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-08",
      "name": "NovaJet Self-Adhesive Digital Label Stock",
      "slug": "novajet-self-adhesive-digital-label-stock",
      "sku": "PP-MED-615",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "technova",
      "shortDescription": "Precision-converted paper and filmic self-adhesive sheets for high-vibrancy short-run product labels.",
      "description": "High-tack acrylic permanent adhesive paired with lay-flat release liners ensures clean die-cutting and bubble-free application across cosmetics, pharma vials, food jars, and logistics barcodes.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": 1420,
      "mrpUnit": "per 100-sheet pack",
      "showMrp": true,
      "mrpNote": "Rough estimate (excl. GST) for 13×19 in gloss paper/PVC grades.",
      "packSizes": [
        "100 Sheets (12×18 in)",
        "100 Sheets (13×19 in)",
        "Jumbo Rolls"
      ],
      "substrates": [
        "Gloss Art Paper",
        "Clear BOPP",
        "White Matte PVC",
        "Gold/Silver Metallic PET"
      ],
      "applications": [
        "FMCG Bottle Labels",
        "Pharma Vials",
        "Logistics Shipping Labels",
        "Asset Stickers"
      ],
      "features": [
        "Clean bleed-free edge cutting on flatbed plotters",
        "High-tack moisture-resistant adhesive",
        "Lay-flat kraft liner minimizes printer curl",
        "Compatible with UV, laser, and digital offset presses"
      ],
      "specs": [
        {
          "label": "Face Stock GSM",
          "value": "80 – 100 gsm (paper) / 50 – 80 μm (film)"
        },
        {
          "label": "Adhesive",
          "value": "Permanent Acrylic Emulsion"
        },
        {
          "label": "Application Temp",
          "value": "Min +5°C"
        },
        {
          "label": "Release Liner",
          "value": "Glassine / Yellow Kraft 90–120 gsm"
        }
      ],
      "leadTime": "Ready Stock",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-09",
      "name": "PolyComp Compressible Offset Blanket",
      "slug": "flint-polycomp-compressible-offset-blanket",
      "sku": "PP-PRS-701",
      "categorySlug": "rubber-blankets",
      "brandSlug": "technova",
      "shortDescription": "Precision 4-ply compressible rubber offset blanket engineered for razor-sharp solids and minimal smash recovery time.",
      "description": "Ideal for mixed commercial and heavy packaging carton runs. Features a micro-ground buffing surface that minimizes dot gain, releases sheets effortlessly, and resists swelling against both conventional and UV washes.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": 4850,
      "mrpUnit": "per sq. mtr (barred extra)",
      "showMrp": true,
      "mrpNote": "Rough estimate per sq. meter. Custom barring available for Heidelberg, Komori, Roland & KBA.",
      "packSizes": [
        "Cut-to-Size Barred Blanket",
        "Master Roll (10 m / 25 m)"
      ],
      "substrates": [
        "All Commercial & Packaging Presses"
      ],
      "applications": [
        "Sheetfed Offset",
        "Packaging Carton Printing",
        "Web Offset"
      ],
      "features": [
        "Closed-cell compressible layer absorbs smash shocks",
        "Superior ink transfer for solids and fine reversed type",
        "Swelling-resistant top rubber compound",
        "Custom precision aluminium barring available on order"
      ],
      "specs": [
        {
          "label": "Thickness",
          "value": "1.95 mm (4-ply) / 1.70 mm (3-ply)"
        },
        {
          "label": "Surface Roughness (Ra)",
          "value": "0.9 – 1.2 μm"
        },
        {
          "label": "Hardness (Shore A)",
          "value": "78 – 80°"
        },
        {
          "label": "Elongation @ 10 N/mm",
          "value": "< 0.8%"
        }
      ],
      "leadTime": "24–48 hrs custom barring",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-10",
      "name": "NovaWash Pro FOGRA-Approved Blanket Wash",
      "slug": "novawash-pro-fogra-approved-blanket-wash",
      "sku": "PP-PRS-714",
      "categorySlug": "offset-uv-chemicals",
      "brandSlug": "technova",
      "shortDescription": "High-flash-point water-miscible press wash delivering rapid ink solvency with minimal roller swelling.",
      "description": "Safe, economical manual and automatic blanket & roller wash engineered for high-volume commercial pressrooms. Cleans stubborn dried ink pigments rapidly while protecting rubber elastomers and extending blanket life.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": 245,
      "mrpUnit": "per litre",
      "showMrp": true,
      "mrpNote": "Rough estimate (excl. GST). 200L barrel pricing offers substantial B2B savings.",
      "packSizes": [
        "5 Litre Jerrycan",
        "20 Litre Drum",
        "200 Litre Barrel"
      ],
      "substrates": [
        "Auto-Wash Systems",
        "Manual Wash Operations"
      ],
      "applications": [
        "Offset Blanket Cleaning",
        "Roller Maintenance",
        "Colour Changeover"
      ],
      "features": [
        "Flash point > 62°C for enhanced pressroom safety",
        "Low aromatic odour profile",
        "Leaves zero greasy residue on blankets",
        "Water-miscible up to 30% for paper lint removal"
      ],
      "specs": [
        {
          "label": "Flash Point",
          "value": "> 62°C (Closed Cup)"
        },
        {
          "label": "Approval",
          "value": "FOGRA Tested / OEM Safe"
        },
        {
          "label": "Evaporation Rate",
          "value": "Controlled Medium"
        },
        {
          "label": "Compatibility",
          "value": "Conventional & Mixed EPDM/NBR Rollers"
        }
      ],
      "leadTime": "Ready Stock — Daily dispatch",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-11",
      "name": "AquaShield High-Gloss Aqueous Dispersion Coating",
      "slug": "aquashield-high-gloss-aqueous-dispersion-coating",
      "sku": "PP-ADH-802",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "chemline",
      "shortDescription": "Fast-drying inline water-based gloss coating offering crystal clarity, zero yellowing, and strong rub protection.",
      "description": "Designed for inline chamber-doctor-blade and two-roller coating units on sheetfed offset presses. Provides fast block-free stacking, vibrant gloss pop over dark solids, and clean foil-stamp / glue-flap receptivity.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": 265,
      "mrpUnit": "per kg",
      "showMrp": true,
      "mrpNote": "Rough estimate (excl. GST). Also available in Satin Matte & Soft-Touch Velvet grades.",
      "packSizes": [
        "25 kg Drum",
        "50 kg Drum",
        "200 kg Drum",
        "1000 kg IBC"
      ],
      "substrates": [
        "Coated Carton Board",
        "Art Card",
        "Duplex Board"
      ],
      "applications": [
        "FMCG Cartons",
        "Catalogue Covers",
        "Pharma Folding Boxes",
        "Luxury Rigid Boxes"
      ],
      "features": [
        "Non-yellowing crystal-clear film",
        "Rapid setting eliminates spray powder dependency",
        "Strong scuff and fingerprint resistance",
        "Food-packaging secondary carton compliant"
      ],
      "specs": [
        {
          "label": "Viscosity (Ford Cup #4)",
          "value": "42 – 52 seconds @ 25°C"
        },
        {
          "label": "Gloss (60°)",
          "value": "75 – 84 GU"
        },
        {
          "label": "Solids Content",
          "value": "40 ± 2%"
        },
        {
          "label": "pH",
          "value": "8.0 – 8.8"
        }
      ],
      "leadTime": "Ready Stock",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    },
    {
      "id": "prod-12",
      "name": "ChemBond Solventless Lamination Adhesive (2K)",
      "slug": "chembond-solventless-lamination-adhesive-2k",
      "sku": "PP-ADH-819",
      "categorySlug": "packaging-adhesives-hotmelt",
      "brandSlug": "chemline",
      "shortDescription": "High-speed two-component solventless polyurethane adhesive for food-grade flexible packaging laminates.",
      "description": "Built for modern high-output solventless laminators processing PET, BOPP, metallised films, aluminium foil, and PE. Fast curing kinetics enable quick slitting turnaround with zero primary aromatic amine migration risks.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": 360,
      "mrpUnit": "per kg (set)",
      "showMrp": true,
      "mrpNote": "Rough estimate per blended kg set (excl. GST). Call for tanker/drum contract rates.",
      "packSizes": [
        "20 kg A + 16 kg B Pails",
        "200 kg Drum Pair"
      ],
      "substrates": [
        "PET / Met-PET",
        "BOPP / CPP",
        "Aluminium Foil",
        "LDPE / LLDPE"
      ],
      "applications": [
        "Barrier Food Pouches",
        "Vacuum Packaging",
        "Coffee & Dairy Laminates",
        "Pharma Strips"
      ],
      "features": [
        "100% solids — zero solvent emissions",
        "Fast bond build for 24-hour slitting readiness",
        "Excellent optical clarity on transparent structures",
        "High COF retention for smooth form-fill-seal lines"
      ],
      "specs": [
        {
          "label": "Mix Ratio (NCO : OH)",
          "value": "100 : 80 by weight"
        },
        {
          "label": "Application Temp",
          "value": "38 – 45°C"
        },
        {
          "label": "Coating Weight",
          "value": "1.4 – 2.2 g/m²"
        },
        {
          "label": "Max Machine Speed",
          "value": "Up to 450 m/min"
        }
      ],
      "leadTime": "2–3 working days",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-20T10:00:00.000Z"
    }
  ],
  "documents": [
    {
      "id": "doc-01",
      "title": "Paras Products Master B2B Catalogue 2026–27",
      "code": "PP-CAT-2026",
      "type": "Catalogue",
      "description": "Complete product index across offset inks, liquid packaging inks, UV systems, digital media, pressroom chemicals, and Ink Matching Centre capabilities.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    },
    {
      "id": "doc-02",
      "title": "Toyo UltraGloss CMYK Process Ink — Technical Data Sheet",
      "code": "TDS-PP-OFF-101",
      "type": "TDS",
      "categorySlug": "inks-and-varnish",
      "productId": "prod-01",
      "description": "Tack, setting curve, lightfastness ratings, rub resistance, and press handling guidance.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    },
    {
      "id": "doc-03",
      "title": "ApexGrav Toluene-Free Liquid Ink — Technical Data Sheet",
      "code": "TDS-PP-LIQ-301",
      "type": "TDS",
      "categorySlug": "inks-and-varnish",
      "productId": "prod-03",
      "description": "Dilution ratios, viscosity windows, solvent retention notes, and lamination compatibility.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    },
    {
      "id": "doc-04",
      "title": "LumaCure LED-UV Ink Series — Safety & Handling Sheet",
      "code": "MSDS-PP-UV-402",
      "type": "MSDS",
      "categorySlug": "inks-and-varnish",
      "productId": "prod-05",
      "description": "Handling precautions, PPE guidance, storage temperature requirements, and spill response summary.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    },
    {
      "id": "doc-05",
      "title": "Saraprint Synthetic PET Media — Application Guide",
      "code": "GDE-PP-MED-601",
      "type": "Guide",
      "categorySlug": "pet-pp-films",
      "productId": "prod-07",
      "description": "Printer profile recommendations, thickness selection matrix, finishing, and die-cutting tips.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    },
    {
      "id": "doc-06",
      "title": "Paras Ink Matching Centre — Custom Shade Matching Brochure",
      "code": "BR-IK-2026",
      "type": "Brochure",
      "description": "Overview of spectrophotometric shade formulation, Delta-E tolerances, minimum batch sizes, and turnaround SLAs.",
      "fileSizeLabel": "Generated PDF",
      "updatedAt": "2026-12-20"
    }
  ],
  "events": [
    {
      "id": "evt-01",
      "title": "PRINTPACK INDIA 2027",
      "slug": "printpack-india-2027",
      "dateLabel": "30 Jan – 03 Feb 2027",
      "startDate": "2027-01-30",
      "endDate": "2027-02-03",
      "venue": "India Expo Centre & Mart",
      "city": "Greater Noida, Delhi-NCR",
      "booth": "Exhibition Visitor & Partner Desk (Details TBC)",
      "category": "Print & Packaging Exhibition",
      "description": "India's premier exhibition for printing, packaging, and converting technologies. Connect with the Paras Products technical team to discuss custom Ink Matching Centre shade programs, toluene-free packaging systems, and annual pressroom supply contracts.",
      "status": "Upcoming"
    },
    {
      "id": "evt-02",
      "title": "LabelExpo India Technical Meet",
      "slug": "labelexpo-india-technical-meet",
      "dateLabel": "18 – 21 Mar 2027",
      "startDate": "2027-03-18",
      "endDate": "2027-03-21",
      "venue": "Pragati Maidan (Bharat Mandapam)",
      "city": "New Delhi",
      "booth": "Partner Briefing",
      "category": "Narrow-Web & Labels",
      "description": "Focused technical showcase covering UV/LED-UV label inks, synthetic non-tearable digital label stocks, and inline barrier coating solutions.",
      "status": "Upcoming"
    },
    {
      "id": "evt-03",
      "title": "Paras Color Lab Open House & Workshop",
      "slug": "paras-color-lab-open-house",
      "dateLabel": "15 May 2027",
      "startDate": "2027-05-15",
      "endDate": "2027-05-15",
      "venue": "Paras Ink Matching Centre",
      "city": "Head Office Facility",
      "booth": "By Prior RSVP",
      "category": "Technical Workshop",
      "description": "Hands-on session for press managers and brand QC teams on spectrophotometric colour control, Delta-E tolerances, Pantone drawdown verification, and waste reduction.",
      "status": "Upcoming"
    }
  ],
  "enquiries": [
    {
      "id": "enq-seed-01",
      "type": "quote",
      "name": "Rajesh Mehta",
      "company": "Crest Packaging Pvt. Ltd.",
      "email": "procurement@crestpack.example",
      "phone": "+91 98200 11223",
      "city": "Mumbai",
      "productId": "prod-01",
      "productName": "Toyo UltraGloss Process CMYK Offset Ink",
      "productSku": "PP-OFF-101",
      "quantity": "500 kg / month",
      "indicativeMrpShown": "₹680 per kg",
      "message": "Looking for annual contract pricing for 4-colour Heidelberg XL press running folding cartons.",
      "status": "New",
      "createdAt": "2026-12-22T09:15:00.000Z"
    }
  ],
  "settings": {
    "companyName": "Paras Products",
    "tagline": "Where Chemistry meets creativity.",
    "foundedYear": 1996,
    "yearsExperienceLabel": "30",
    "email": "parasproducts@parasproduct.com",
    "phoneDisplay": "+91 93008 82151",
    "phoneRaw": "+919300882151",
    "whatsappNumber": "917587653077",
    "addressLine1": "Industrial Printing Materials Hub",
    "addressLine2": "Authorised Distribution & Ink Matching Centre",
    "cityStatePin": "India",
    "businessHours": "Mon – Sat: 10:30 AM – 8:30 PM IST",
    "gstNote": "GSTIN: 23ACDPV6502B1Z2. Indicative MRP figures are rough estimates excluding applicable GST & freight. Final B2B pricing is confirmed via formal quotation. Government Tenders accepted. Delivery available across India.",
    "stats": [
      {
        "value": "30",
        "label": "Years Experience (Since 1996)"
      },
      {
        "value": "11",
        "label": "Product Categories (A–K)"
      },
      {
        "value": "9",
        "label": "Authorised Channel Partners"
      },
      {
        "value": "ΔE < 1.0",
        "label": "Ink Matching Precision"
      }
    ],
    "milestones": [
      {
        "year": "1996",
        "title": "The Foundation",
        "description": "Paras Products was established by Mr. Narendra Vishwakarma with a vision to bring reliability, accountability, and service excellence to the printing industry's raw material supply chain."
      },
      {
        "year": "2002",
        "title": "A Strategic Partnership",
        "description": "Entered into an authorized channel partnership with Toyo Ink India Pvt. Ltd., strengthening the company's presence in the printing ink segment."
      },
      {
        "year": "2010",
        "title": "Expansion into Digital Solutions",
        "description": "Expanded into the digital printing segment through an association with Polyplex Corporation Ltd., diversifying the product portfolio."
      },
      {
        "year": "2016",
        "title": "Strengthening Digital Print Media",
        "description": "Further strengthened the digital printing portfolio through an association with TechNova, entering the digital print media segment."
      },
      {
        "year": "2024",
        "title": "Introduction of Aqua Ink Division",
        "description": "Added the Aqua Ink Division to the business, expanding capabilities and water-based ink offerings."
      },
      {
        "year": "2025",
        "title": "Expanded the Digital Media Segment",
        "description": "Added digital stickers, thermal lamination rolls, and allied digital media products."
      },
      {
        "year": "2026",
        "title": "Addition of Organic Coatings Ltd",
        "description": "Added Organic Coatings Ltd to the authorised partner portfolio, expanding industrial coatings and printing solutions."
      },
      {
        "year": "2027",
        "title": "Establishment of Ink Matching Centre",
        "description": "Established a dedicated Ink Matching Centre, strengthening specialised and Pantone ink matching capabilities."
      }
    ],
    "inkKitchen": {
      "badge": "Dedicated Sub-Division · Paras Ink Matching Centre",
      "headline": "Paras Ink Matching Centre",
      "subheadline": "Custom Pantone, brand-standard, and substrate-specific spot ink formulations engineered with spectrophotometric accuracy.",
      "introNote": "This dedicated Ink Matching Centre micro-section is built to host Paras Products' complete custom ink blending details, lab standards, and shade library. Additional client specifications can be published anytime via the Admin Panel.",
      "turnaroundLabel": "24 – 48 Hours",
      "deltaETarget": "ΔE ≤ 1.0",
      "minBatchLabel": "From 1 kg Trial to Tonnage",
      "capabilities": [
        {
          "title": "Pantone® & Physical Sample Matching",
          "description": "Match exact coated/uncoated Pantone references, swatch books, or printed client press sheets under D50/D65 daylight viewing."
        },
        {
          "title": "Substrate-Specific Calibration",
          "description": "Formulations tuned directly on your actual board, uncoated paper, kraft, BOPP, PET, or metallic film for true on-press accuracy."
        },
        {
          "title": "Repeat Batch Traceability",
          "description": "Every approved recipe is archived digitally by unique shade ID so re-orders months later match your original run consistently."
        },
        {
          "title": "Rapid Pressroom Support",
          "description": "Emergency shade top-ups and colour troubleshooting to eliminate expensive press downtime during high-stakes brand runs."
        }
      ],
      "equipment": [
        {
          "name": "Spectrophotometer (D50 / D65)",
          "purpose": "Measures LAB colour coordinates and verifies ΔE tolerance against master targets."
        },
        {
          "name": "Precision Gravimetric Blending Scale",
          "purpose": "Micro-gram accuracy dispensing for repeatable small trials and bulk scale-ups."
        },
        {
          "name": "IGT / Automated Lab Proofer",
          "purpose": "Simulates controlled ink film weight on the customer's exact substrate before dispatch."
        },
        {
          "name": "Standardized Viewing Booth",
          "purpose": "Eliminates metamerism under calibrated daylight, store TL84, and UV lighting sources."
        }
      ],
      "processSteps": [
        {
          "step": "01",
          "title": "Submit Shade Brief",
          "detail": "Share Pantone code, HEX/CMYK target, substrate, ink type (Offset/UV/Flexo), finish, and required batch size."
        },
        {
          "step": "02",
          "title": "Lab Formulation",
          "detail": "Our technicians calculate base pigment recipes digitally and weigh precision test batches in the Ink Matching Centre."
        },
        {
          "step": "03",
          "title": "Drawdown & ΔE Proof",
          "detail": "Printed drawdown strips are verified spectrophotometrically for ΔE ≤ 1.0 and shared for approval."
        },
        {
          "step": "04",
          "title": "Batch Blending & Dispatch",
          "detail": "Approved recipe is blended in sealed containers, tagged with batch code, and dispatched with full traceability."
        }
      ],
      "extraSections": [
        {
          "heading": "Additional Ink Matching Centre Information",
          "content": "Detailed Ink Matching Centre capabilities, shade charts, specialised packaging compliance notes, and custom service SLAs will be updated here directly via the Paras Products content manager."
        }
      ]
    },
    "gstNumber": "23ACDPV6502B1Z2"
  }
};
