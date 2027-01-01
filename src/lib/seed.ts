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
      "id": "cat-rubber-blankets",
      "name": "Rubber Blankets",
      "slug": "rubber-blankets",
      "shortDescription": "Compressible offset and UV printing blankets for sharp dot reproduction and long runs.",
      "description": "Multi-ply compressible rubber blankets built for consistent ink transfer, smash resistance, and stability across Heidelberg, Komori, Roland, and KBA presses.",
      "image": "/images/cat-pressroom.jpg",
      "icon": "ShieldCheck",
      "order": 2
    },
    {
      "id": "cat-ctp-plates",
      "name": "CTP Plates",
      "slug": "ctp-plates",
      "shortDescription": "Thermal and violet Computer-to-Plate imaging plates for commercial and packaging presses.",
      "description": "Precision aluminium CTP offset printing plates delivering high resolution, clean run-length durability, and consistent dot stability on press.",
      "image": "/images/cat-uv-inks.jpg",
      "icon": "Sparkles",
      "order": 3
    },
    {
      "id": "cat-adhesives-hotmelt",
      "name": "Packaging Adhesives, Hotmelts & Tapes",
      "slug": "packaging-adhesives-hotmelt",
      "shortDescription": "Packaging adhesives, hotmelts, lamination & food barrier coatings, and industrial tapes.",
      "description": "Water-based and hotmelt packaging adhesives, lamination & food barrier coatings, hardeners, bookbinding & jelly glues, and industrial tapes (Masking, BOPP, Double-Sided Tissue, Heat Seal Corner, and Paper/Kraft tapes).",
      "image": "/images/cat-liquid-inks.jpg",
      "icon": "Droplets",
      "order": 4
    },
    {
      "id": "cat-stitching-wire",
      "name": "Stitching Wire",
      "slug": "stitching-wire",
      "shortDescription": "High-tensile galvanized and flat binding wire spools for saddle stitching and print finishing.",
      "description": "Uniformly coated stitching wire designed for jam-free high-speed binding across books, magazines, catalogues, and commercial print finishing lines.",
      "image": "/images/cat-pressroom.jpg",
      "icon": "Layers",
      "order": 5
    },
    {
      "id": "cat-plotter-roll",
      "name": "Plotter Paper Roll",
      "slug": "plotter-paper-roll",
      "shortDescription": "CAD bond, coated matte, and photo-grade inkjet plotter rolls for wide-format printers.",
      "description": "Smooth-feed plotter paper rolls engineered for crisp architectural drawings, engineering plans, proofing layouts, and wide-format digital print output.",
      "image": "/images/cat-print-media.jpg",
      "icon": "ScrollText",
      "order": 6
    },
    {
      "id": "cat-thermal-lamination",
      "name": "Thermal Lamination Roll",
      "slug": "thermal-lamination-roll",
      "shortDescription": "Gloss, matte, and velvet thermal lamination rolls for cartons, covers, and commercial prints.",
      "description": "Reliable BOPP thermal lamination films providing strong adhesion, scuff resistance, and clean post-press finishing on offset and digital sheets.",
      "image": "/images/cat-print-media.jpg",
      "icon": "ScrollText",
      "order": 7
    },
    {
      "id": "cat-pet-pp-films",
      "name": "PET / PP Films",
      "slug": "pet-pp-films",
      "shortDescription": "Non-tearable coated polyester (PET) and polypropylene (PP) synthetic print substrates.",
      "description": "Waterproof, tear-resistant PET and PP films from Polyplex Corporation Ltd. and partner lines suited for digital presses, menus, tags, ID cards, and industrial labels.",
      "image": "/images/cat-print-media.jpg",
      "icon": "Layers",
      "order": 8
    },
    {
      "id": "cat-digital-stickers",
      "name": "Digital Stickers and Allied Products",
      "slug": "digital-stickers-allied-products",
      "shortDescription": "Self-adhesive digital label stocks, PVC/PET sticker sheets, and allied print media.",
      "description": "Application-ready digital sticker sheets, self-adhesive label rolls, and allied commercial print consumables engineered for sharp toner and inkjet output.",
      "image": "/images/hero-inks.jpg",
      "icon": "Palette",
      "order": 9
    },
    {
      "id": "cat-backlit-laser-inkjet-label",
      "name": "Backlit / Laser / Inkjet / Label Face Films",
      "slug": "backlit-laser-inkjet-label-face-films",
      "shortDescription": "Polyester backlit films, laser printer films, inkjet films, and label face films from Polyplex Saraprint and TechNova.",
      "description": "Specialty coated polyester (PET) digital imaging media spanning backlit display films, laser printer positive films, inkjet films, and ready-to-print label face stocks from Polyplex (Saraprint) and TechNova (NovaLife & NovaJet).",
      "image": "/images/cat-print-media.jpg",
      "icon": "Layers",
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
      "name": "TechNova DPM",
      "slug": "technova",
      "origin": "India",
      "tagline": "Now Polyplex Digiprint Pvt. Ltd. — Prepress, CtP & Pressroom Chemistry",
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
      "name": "Polyplex Digiprint Pvt. Ltd.",
      "slug": "polyplex-digiprint",
      "origin": "India",
      "tagline": "Formerly Polyplex Corp. Ltd. — Saraprint PET, Thermal Lamination & Films",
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
      "image": "/images/catalogue/toyo-leoman-black.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "1 kg",
        "2 kg",
        "5 kg"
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "Conventional Inks"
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
      "image": "/images/catalogue/toyo-gt-plus-magenta.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "Conventional Inks"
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
      "image": "/images/catalogue/toyo-lioflex-aqua-green.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "Water-Based Flexo Inks"
    },
    {
      "id": "prod-04",
      "name": "HydroFlex Water-Based Corrugated Ink",
      "slug": "hydroflex-water-based-corrugated-ink",
      "sku": "PP-LIQ-318",
      "categorySlug": "inks-and-varnish",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Low-VOC water-based flexographic ink tailored for kraft liners, master cartons, and e-commerce shippers.",
      "description": "Delivers bold solid coverage and crisp barcode readability on recycled kraft, bleached white-top liners, and corrugated boards. Fast drying with excellent wet-rub resistance and clean anilox release.",
      "image": "/images/catalogue/toyo-lioflex-aqua-green.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "Water-Based Flexo Inks"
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
      "image": "/images/catalogue/toyo-instacure-111-black.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "LED-UV Flexo Inks"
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
      "image": "/images/catalogue/toyo-instacure-111-white.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
        "Custom matched tones available via Paras Ink Matching Centre"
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "UV Inks & Coatings"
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
      "indicativeMrp": null,
      "mrpUnit": "per 100-sheet pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "indicativeMrp": null,
      "mrpUnit": "per 100-sheet pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "indicativeMrp": null,
      "mrpUnit": "per sq. mtr (barred extra)",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "categorySlug": "inks-and-varnish",
      "brandSlug": "technova",
      "shortDescription": "High-flash-point water-miscible press wash delivering rapid ink solvency with minimal roller swelling.",
      "description": "Safe, economical manual and automatic blanket & roller wash engineered for high-volume commercial pressrooms. Cleans stubborn dried ink pigments rapidly while protecting rubber elastomers and extending blanket life.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per litre",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "UV Inks & Coatings"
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
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "UV Inks & Coatings"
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
      "indicativeMrp": null,
      "mrpUnit": "per kg (set)",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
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
      "updatedAt": "2026-12-20T10:00:00.000Z",
      "subCategory": "Lamination"
    },
    {
      "id": "prod-toyo-sheetfed",
      "name": "Sheetfed Offset Ink",
      "slug": "toyo-sheetfed-offset-ink",
      "sku": "PP-TI-SF01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Mineral-oil-free and cobalt-free sheetfed offset inks engineered for high pigmentation, sharp dot reproduction, and lasting gloss.",
      "description": "Conventional sheetfed offset ink range from artience Toyo Ink India formulated for modern multi-colour commercial and packaging presses. Delivers high pigmentation and mileage, quick and stable ink-water balance, strong blocking resistance, gloss retention, and high rub resistance.",
      "image": "/images/catalogue/toyo-intense-cyan.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "1 kg",
        "2 kg",
        "5 kg"
      ],
      "substrates": [
        "Coated Art Paper",
        "Uncoated Paper",
        "Carton Board"
      ],
      "applications": [
        "Commercial Printing",
        "Folding Cartons",
        "Brochures & Catalogues"
      ],
      "features": [
        "Mineral oil & cobalt free formulation",
        "Excellent dot reproduction, drying, and setting",
        "High pigmentation, mileage, and gloss retention",
        "Quick, stable ink-water balance with strong blocking & rub resistance"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Conventional Inks — Sheetfed Ink"
        },
        {
          "label": "Formulation",
          "value": "Mineral Oil & Cobalt Free"
        },
        {
          "label": "Regulatory Compliance",
          "value": "ROHS, Phthalate Free, EN 71-3, PFOA & PFOS"
        },
        {
          "label": "Chemical Standards",
          "value": "REACH SVHC, Cobalt Free, MOAH/MOSH"
        },
        {
          "label": "Industry Norms",
          "value": "IS 15495:2020, EN 14582 Halogen Compliance, ISO 2846-1"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Sheetfed Offset Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "Mineral-oil-free and cobalt-free sheetfed offset inks from artience Toyo Ink India with IS 15495:2020 and ISO 2846-1 compliance.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-weboffset",
      "name": "WT Black — Web Offset Ink (Newspaper)",
      "slug": "toyo-web-offset-ink",
      "sku": "PP-TI-WO02",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "artience NEWSKING WT Black web offset ink for newspaper segment (20 kg).",
      "description": "Conventional web offset ink series from artience Toyo Ink India designed for high-speed web presses requiring consistent colour density, clean dot reproduction, fast setting, blocking resistance, and reliable rub performance.",
      "image": "/images/catalogue/toyo-newsking-black.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "20 kg"
      ],
      "substrates": [
        "Newsprint",
        "Maplitho",
        "Coated Web Paper"
      ],
      "applications": [
        "Web Offset Publications",
        "Magazines",
        "Newspapers & Inserts"
      ],
      "features": [
        "Mineral oil & cobalt free formulation",
        "Quick, stable ink-water balance at press speed",
        "High pigmentation, mileage, and dot reproduction",
        "High rub resistance with blocking resistance"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Conventional Inks — Web Ink"
        },
        {
          "label": "Colour / Segment",
          "value": "WT Black — For newspaper segment"
        },
        {
          "label": "Packaging",
          "value": "20 kg"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Web Offset Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "Conventional web offset printing inks from artience Toyo Ink India engineered for stable ink-water balance and ISO 2846-1 colour accuracy.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-spotcolor",
      "name": "Spot Color Ink",
      "slug": "toyo-spot-color-ink",
      "sku": "PP-TI-SC03",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Spot colours: Royal Blue, Vivid Green, Fire Orange, India Red, Gloria Red, Violet, Gold & Mixing White.",
      "description": "Conventional spot color ink portfolio from artience Toyo Ink India suited for exact brand colour reproduction and solid packaging areas. Delivers strong pigmentation, gloss retention, rapid setting, and rub resistance. Custom matched shades available via Paras Ink Matching Centre.",
      "image": "/images/catalogue/toyo-spot-colour-shelf.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Coated Art Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Brand Identity Solids",
        "Packaging Cartons",
        "Pantone Shade Matching"
      ],
      "features": [
        "Mineral oil & cobalt free base inks",
        "High pigmentation for uniform solid coverage",
        "Gloss retention and high rub resistance",
        "Custom shade matching via Paras Ink Matching Centre"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Conventional Inks — Spot Colour"
        },
        {
          "label": "Available Colours",
          "value": "Royal Blue, Vivid Green, Fire Orange, India Red, Gloria Red, Violet, Gold, Mixing White"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Spot Color Offset Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "High-pigmentation conventional spot color offset inks with custom Pantone shade matching at Paras Ink Matching Centre.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-mild-solvent",
      "name": "Mild Solvent Inkjet Ink",
      "slug": "toyo-mild-solvent-inkjet-ink",
      "sku": "PP-TI-IJ01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Inkjet Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Eco-friendly mild solvent wide-format inkjet ink with strong alcohol and scratch resistance across major print heads.",
      "description": "Mild solvent inkjet ink series from artience Toyo Ink India formulated for reliable jetting, eco-friendly performance, and excellent alcohol and scratch resistance across industrial signage and wide-format digital printers.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per litre",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Flex & Vinyl",
        "Frontlit / Backlit Media",
        "One-Way Vision"
      ],
      "applications": [
        "Outdoor Signage",
        "Hoardings & Banners",
        "Fleet Graphics"
      ],
      "features": [
        "Eco-friendly inkjet formulation",
        "Excellent alcohol and scratch resistance",
        "Broad compatibility with industrial print heads"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Inkjet Inks — Mild Solvent"
        },
        {
          "label": "Resistance",
          "value": "Excellent alcohol & scratch resistance"
        },
        {
          "label": "Compatible Print Heads",
          "value": "KM512/512i, KM1024/1024i, XAAR 128, Seiko, Ricoh Gen 4/5"
        },
        {
          "label": "Profile",
          "value": "Eco-friendly"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Mild Solvent Inkjet Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "Eco-friendly mild solvent inkjet inks compatible with Konica Minolta, XAAR 128, Seiko, and Ricoh Gen 4/5 print heads.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-eco-solvent",
      "name": "Eco Solvent Inkjet Ink",
      "slug": "toyo-eco-solvent-inkjet-ink",
      "sku": "PP-TI-IJ02",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Inkjet Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Eco-friendly eco-solvent inkjet inks engineered for indoor/outdoor signage with high scratch and alcohol resistance.",
      "description": "Eco solvent inkjet ink line from artience Toyo Ink India delivering crisp colour output, eco-friendly chemistry, and excellent alcohol and scratch resistance for commercial signage, displays, and sticker production.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per litre",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Self-Adhesive Vinyl",
        "SAV & Backlit Film",
        "Canvas & Banner"
      ],
      "applications": [
        "Retail Displays",
        "Indoor/Outdoor Signage",
        "Digital Stickers & Decals"
      ],
      "features": [
        "Eco-friendly low-odour profile",
        "Excellent alcohol and scratch resistance",
        "Compatible with KM512/512i, KM1024/1024i, XAAR 128, Seiko & Ricoh Gen 4/5"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Inkjet Inks — Eco Solvent"
        },
        {
          "label": "Resistance",
          "value": "Excellent alcohol & scratch resistance"
        },
        {
          "label": "Compatible Print Heads",
          "value": "KM512/512i, KM1024/1024i, XAAR 128, Seiko, Ricoh Gen 4/5"
        },
        {
          "label": "Profile",
          "value": "Eco-friendly"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Eco Solvent Inkjet Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "Eco solvent inkjet inks from artience Toyo Ink India with strong scratch and alcohol resistance for wide-format printers.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-uv-inkjet",
      "name": "UV Inkjet Ink",
      "slug": "toyo-uv-inkjet-ink",
      "sku": "PP-TI-IJ03",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Inkjet Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV-curable wide-format inkjet inks delivering eco-friendly curing with high scratch and alcohol resistance.",
      "description": "UV inkjet ink range from artience Toyo Ink India built for rigid and roll-to-roll digital UV presses. Offers eco-friendly formulation alongside excellent alcohol and scratch resistance across industrial print heads.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per litre",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Rigid Boards",
        "Acrylic & Foam Board",
        "Vinyl & Coated Films"
      ],
      "applications": [
        "Rigid Signage",
        "POS Displays",
        "Specialty Industrial Graphics"
      ],
      "features": [
        "Eco-friendly UV inkjet chemistry",
        "Excellent alcohol and scratch resistance",
        "Compatible with KM512/512i, KM1024/1024i, XAAR 128, Seiko & Ricoh Gen 4/5"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Inkjet Inks — UV Inkjet"
        },
        {
          "label": "Resistance",
          "value": "Excellent alcohol & scratch resistance"
        },
        {
          "label": "Compatible Print Heads",
          "value": "KM512/512i, KM1024/1024i, XAAR 128, Seiko, Ricoh Gen 4/5"
        },
        {
          "label": "Profile",
          "value": "Eco-friendly"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "UV Inkjet Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "Industrial UV inkjet inks from artience Toyo Ink India compatible with major Konica Minolta, XAAR, Seiko, and Ricoh print heads.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-plastic-colorant",
      "name": "Masterbatch & Plastic Colorants",
      "slug": "toyo-masterbatch-plastic-colorants",
      "sku": "PP-TI-PC01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Plastic Colorants",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Special effect and performance masterbatches manufactured in a dust-free, heavy-metal-free facility for polymers and packaging.",
      "description": "Plastic colorants and masterbatch portfolio from artience Toyo Ink India spanning special effect MB (Pearl, Fluorescent) and performance MB (light diffuser, UV for PET/EVA/PE/PP, PPA, Antiblock, Antistatic, SMART MB). Manufactured in a dust-free, heavy-metal-free plant for rigid and flexible packaging, automotive, PC sheet, toys, and pharma sectors.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "PE",
        "PP",
        "PA-6 & PA-66",
        "PET",
        "PBT",
        "PC",
        "PS",
        "PMMA"
      ],
      "applications": [
        "Rigid & Flexible Packaging",
        "Automotive Components",
        "PC Sheet",
        "Toys & Pharma Packaging"
      ],
      "features": [
        "Special effect masterbatch: Pearl & Fluorescent",
        "Performance masterbatch: Light diffuser, UV (PET/EVA/PE/PP), PPA, Antiblock, Antistatic, SMART MB",
        "Dust-free & heavy-metal-free manufacturing plant",
        "Suited for blow molding, injection molding, film & sheet extrusion"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Plastic Colorants"
        },
        {
          "label": "Product Types",
          "value": "Special Effect MB (Pearl, Fluorescent) & Performance MB"
        },
        {
          "label": "Polymer Compatibility",
          "value": "PE, PP, PA-6&66, PET, PBT, PC, PS, PMMA"
        },
        {
          "label": "Processes",
          "value": "Blow Molding, Injection Molding, Film & Sheet Extrusion"
        },
        {
          "label": "Manufacturing",
          "value": "Dust-free & Heavy-metal-free plant"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Masterbatch & Plastic Colorants (artience Toyo Ink) | Paras Products",
      "seoDescription": "Special effect and performance plastic colorants and masterbatches for PE, PP, PET, PC, and packaging extrusion.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-uv-coatings",
      "name": "UV Ink Coatings & Drip-Off",
      "slug": "toyo-uv-ink-coatings-drip-off",
      "sku": "PP-TI-UV01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "High-transparency UV coatings, Dull Matt & High Slip finishes, non-yellowing varnishes, and Drip-Off solutions.",
      "description": "UV ink coatings and varnishes from artience Toyo Ink India featuring high transparency, specialized Dull Matt and High Slip coatings, non-yellowing performance, Drip-Off solutions, and strong gloss and rub resistance. Compliant with ROHS, Phthalate Free, EN 71-3, ITX & BP Free, and VOC Free norms.",
      "image": "/images/catalogue/toyo-uv-111-gloss-texture.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "20 kg"
      ],
      "substrates": [
        "Coated Art Paper",
        "Folding Carton Board",
        "Metallised Board"
      ],
      "applications": [
        "Drip-Off Packaging",
        "Dull Matt & High Slip Finishes",
        "Luxury Cartons"
      ],
      "features": [
        "High transparency & non-yellowing formulation",
        "Specialized Dull Matt, High Slip, and Drip-Off solutions",
        "Strong gloss and rub resistance",
        "ITX & BP Free, VOC Free, ROHS, Phthalate Free & EN 71-3"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "UV Inks & Coatings"
        },
        {
          "label": "Finish Options",
          "value": "High Gloss, Dull Matt, High Slip, Drip-Off"
        },
        {
          "label": "Performance",
          "value": "High transparency, non-yellowing, rub resistance"
        },
        {
          "label": "Regulatory Compliance",
          "value": "ROHS, Phthalate Free, EN 71-3, ITX & BP Free, VOC Free"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "UV Ink Coatings & Drip-Off Varnishes (artience Toyo Ink) | Paras Products",
      "seoDescription": "VOC-free, ITX & BP-free UV coatings, Dull Matt, High Slip, and Drip-Off varnishes from artience Toyo Ink India.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-wbflexo",
      "name": "Water-Based Flexo Ink & OPVs",
      "slug": "toyo-water-based-flexo-ink-opvs",
      "sku": "PP-TI-WF01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Water-Based Flexo Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Water-based flexo inks and functional overprint varnishes for narrow web, corrugation, preprint, paper bags, and paper cups.",
      "description": "Water-based flexographic inks and OPVs from artience Toyo Ink India engineered for narrow web and corrugation, preprint, paper bag, and paper cup printing. Combines brilliant finish and mechanical resistance with high scuff, gloss, slip, and good re-solubility, plus functional coatings including anti-fungal, barrier, blister, and soft touch.",
      "image": "/images/catalogue/toyo-lioflex-aqua-green.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "20 kg"
      ],
      "substrates": [
        "Corrugated Board",
        "Kraft & Preprint Liners",
        "Paper Bags & Cups",
        "Narrow Web Stock"
      ],
      "applications": [
        "Corrugation & Preprint",
        "Paper Bags",
        "Paper Cups",
        "Narrow Web Labels"
      ],
      "features": [
        "Brilliance in finish with strong mechanical & scuff resistance",
        "High gloss, slip, and good re-solubility",
        "Functional options: anti-fungal, barrier, blister, and soft touch",
        "RoHS, Phthalate Free, and EN 71-3 compliant"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Water-Based Flexo Inks & OPVs"
        },
        {
          "label": "Print Processes",
          "value": "Narrow web, corrugation, preprint, paper bag & paper cup"
        },
        {
          "label": "Functional Options",
          "value": "Anti-fungal, Barrier, Blister, Soft Touch"
        },
        {
          "label": "Regulatory Compliance",
          "value": "RoHS, Phthalate Free, EN 71-3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Water-Based Flexo Inks & OPVs (artience Toyo Ink) | Paras Products",
      "seoDescription": "RoHS & EN 71-3 compliant water-based flexo inks and functional OPVs for corrugation, paper bags, paper cups, and narrow web.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-led-501",
      "name": "LED 501 Series — LED-UV Offset & Flexo Ink",
      "slug": "toyo-led-501-series-uv-ink",
      "sku": "PP-TI-LD501",
      "categorySlug": "inks-and-varnish",
      "subCategory": "LED-UV Flexo Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Fast-curing LED-UV offset and flexo ink series engineered for 385 nm & 395 nm curing arrays with sharp dot reproduction.",
      "description": "LED 501 series from artience Toyo Ink India suitable for both 385 nm and 395 nm LED-UV curing lamps. Delivers excellent adhesion, fast curing, good flow and ink-water balance, high colour strength, dot sharpness, and reliable high-speed press stability.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Coated Paper & Board",
        "Synthetic Substrates",
        "Specialty Packaging Stock"
      ],
      "applications": [
        "LED-UV Offset Printing",
        "LED-UV Flexo Packaging",
        "High-Speed Commercial Runs"
      ],
      "features": [
        "Suitable for 385 nm & 395 nm LED-UV curing",
        "Excellent adhesion and fast curing speed",
        "Good flow and ink-water balance",
        "High colour strength, dot sharpness, and high-speed stability"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "LED-UV Flexo Inks — LED 501 Series"
        },
        {
          "label": "Curing Wavelength",
          "value": "385 nm & 395 nm LED-UV"
        },
        {
          "label": "Key Properties",
          "value": "Fast curing, high colour strength, dot sharpness"
        },
        {
          "label": "Press Stability",
          "value": "High-speed stability with good flow & ink-water balance"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "LED 501 Series LED-UV Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "LED 501 series LED-UV offset and flexo inks engineered for 385 nm & 395 nm curing with high colour strength and dot sharpness.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-toyo-fdo",
      "name": "FDO Series — Rigid Plastic UV Ink",
      "slug": "toyo-fdo-series-rigid-plastic-uv-ink",
      "sku": "PP-TI-FDO",
      "categorySlug": "inks-and-varnish",
      "subCategory": "LED-UV Flexo Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV offset and flexo ink series offering strong adhesion on rigid plastic substrates including PP, PET, and PVC.",
      "description": "FDO series from artience Toyo Ink India designed for demanding non-absorbent rigid plastic substrates such as PP, PET, and PVC. Combines excellent adhesion with fast curing, good flow, high colour strength, dot sharpness, and high-speed stability.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Rigid PP",
        "Rigid PET",
        "PVC Sheets"
      ],
      "applications": [
        "Rigid Plastic Packaging",
        "Plastic Cards & Displays",
        "Non-Absorbent Labels"
      ],
      "features": [
        "Good adhesion on rigid plastic PP, PET, and PVC",
        "Fast curing and high colour strength",
        "Dot sharpness and good flow",
        "Stable performance at high press speeds"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "LED-UV Flexo Inks — FDO Series"
        },
        {
          "label": "Primary Substrates",
          "value": "Rigid plastic (PP, PET, PVC)"
        },
        {
          "label": "Key Properties",
          "value": "Excellent adhesion, fast curing, dot sharpness"
        },
        {
          "label": "Press Stability",
          "value": "Good flow, ink-water balance, high-speed stability"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "FDO Series Rigid Plastic UV Ink (artience Toyo Ink) | Paras Products",
      "seoDescription": "FDO series UV inks from artience Toyo Ink India engineered for strong adhesion on rigid PP, PET, and PVC plastics.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-mrt-spectra",
      "name": "Imprint Spectra",
      "slug": "imprint-spectra-rubber-blanket",
      "sku": "PP-RB-SPEC",
      "categorySlug": "rubber-blankets",
      "brandSlug": "mrt-global",
      "shortDescription": "Blue 3-ply compressible sheetfed all-round rubber blanket for conventional and partial UV inks.",
      "description": "Imprint Spectra is a high-quality sheetfed all-round compressible printing blanket with a fine ground and buffed blue surface. Built with high caliper, a high-density carcass, and strong resistance to swelling and harsh chemistry, delivering excellent sheet release, ink transfer, smash resistance, rebound, and low gauge loss.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per blanket",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Coated Art Paper",
        "Carton Board",
        "Uncoated Paper"
      ],
      "applications": [
        "Sheetfed Commercial Printing",
        "Packaging Presses",
        "Conventional & Partial UV Runs"
      ],
      "features": [
        "High caliper with high-density carcass",
        "Strong resistance to swelling and harsh chemistry",
        "Excellent sheet release and ink transfer",
        "Good smash resistance, rebound, and low gauge loss"
      ],
      "specs": [
        {
          "label": "Colour",
          "value": "Blue"
        },
        {
          "label": "Ink Compatibility",
          "value": "Conventional & UV (Partial)"
        },
        {
          "label": "Surface Finish",
          "value": "Fine Ground & Buffed"
        },
        {
          "label": "Surface Roughness",
          "value": "Ra: 0.5 μm | Rz: 4.5 μm"
        },
        {
          "label": "Thickness",
          "value": "1.96 mm"
        },
        {
          "label": "Construction",
          "value": "3 PLY"
        },
        {
          "label": "Total Hardness",
          "value": "79 SHORE A"
        },
        {
          "label": "Compressible Layer",
          "value": "Closed Cell"
        },
        {
          "label": "Compressibility @ 180N",
          "value": "190 μm"
        },
        {
          "label": "Elongation @ 500N/50mm",
          "value": "≤ 0.75%"
        },
        {
          "label": "Tensile Strength (N/50mm)",
          "value": "≥ 40"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Imprint Spectra Rubber Blanket (1.96 mm, 3-Ply) | Paras Products",
      "seoDescription": "Imprint Spectra blue 3-ply compressible sheetfed rubber blanket (1.96 mm, 79 Shore A) for conventional and partial UV inks.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-mrt-print-uv",
      "name": "Imprint Print UV",
      "slug": "imprint-print-uv-rubber-blanket",
      "sku": "PP-RB-PUV",
      "categorySlug": "rubber-blankets",
      "brandSlug": "mrt-global",
      "shortDescription": "Red 3-ply EPDM-face compressible blanket engineered for high-quality UV printing with maximum wash & swell resistance.",
      "description": "Imprint Print UV features a specially designed new-generation EPDM face compound built specifically for UV inks. Offers maximum resistance to swelling and embossing with UV inks and washes, faster sheet release, easy cleanup, high smash and edge-marking resistance, sharp halftone reproduction, and long service life.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per blanket",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "UV-Coated Board",
        "Metallised PET",
        "Synthetic Sheets",
        "Coated Stock"
      ],
      "applications": [
        "UV Sheetfed Printing",
        "UV Packaging Presses",
        "High-Resolution Halftones"
      ],
      "features": [
        "New-generation EPDM face compound designed for UV printing",
        "Maximum resistance to swelling and embossing with UV inks & washes",
        "Faster sheet release and easy cleanup",
        "High smash and edge-marking resistance with long press life"
      ],
      "specs": [
        {
          "label": "Colour",
          "value": "Red"
        },
        {
          "label": "Face Compound",
          "value": "New-generation EPDM"
        },
        {
          "label": "Ink Compatibility",
          "value": "UV Inks"
        },
        {
          "label": "Surface Finish",
          "value": "Fine Ground & Buffed"
        },
        {
          "label": "Surface Roughness",
          "value": "Ra: 0.7 μm | Rz: 5 μm"
        },
        {
          "label": "Thickness",
          "value": "1.96 mm"
        },
        {
          "label": "Construction",
          "value": "3 PLY"
        },
        {
          "label": "Total Hardness",
          "value": "77 SHORE A"
        },
        {
          "label": "Compressible Layer",
          "value": "Closed Cell"
        },
        {
          "label": "Compressibility @ 180N",
          "value": "190 μm"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Imprint Print UV Rubber Blanket (EPDM, 1.96 mm) | Paras Products",
      "seoDescription": "Imprint Print UV red 3-ply EPDM compressible blanket (1.96 mm, 77 Shore A) engineered for UV ink & wash resistance.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-mrt-underlay",
      "name": "Imprint Underlay",
      "slug": "imprint-underlay-blanket",
      "sku": "PP-RB-ULY",
      "categorySlug": "rubber-blankets",
      "brandSlug": "mrt-global",
      "shortDescription": "Black NBR-compound ground underlay blanket in 0.50–1.50 mm thicknesses for uniform packing and extended blanket life.",
      "description": "Imprint Underlay is a conventional NBR-compound blanket precisely ground for uniform thickness with a superior grip top surface. Primarily used as under-packing/underlay blanket beneath the top printing blanket to ensure consistent gauge and enhance overall blanket life.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per blanket",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "0.50 mm",
        "0.70 mm",
        "1.00 mm",
        "1.30 mm",
        "1.50 mm"
      ],
      "substrates": [
        "Offset Blanket Cylinder Under-packing"
      ],
      "applications": [
        "Under-packing / Underlay",
        "Blanket Life Extension",
        "Sheetfed & Web Cylinders"
      ],
      "features": [
        "Conventional NBR compound precision-ground for uniform thickness",
        "Superior grip top surface",
        "Available across five gauge thicknesses (0.50 mm to 1.50 mm)",
        "Enhances top printing blanket life and impression stability"
      ],
      "specs": [
        {
          "label": "Colour",
          "value": "Black"
        },
        {
          "label": "Compound",
          "value": "NBR"
        },
        {
          "label": "Surface Finish",
          "value": "Ground face finish"
        },
        {
          "label": "Thickness Options",
          "value": "0.50 mm | 0.70 mm | 1.00 mm | 1.30 mm | 1.50 mm"
        },
        {
          "label": "Construction",
          "value": "1 ply | 1 ply | 2 ply | 2 ply | 3 ply"
        },
        {
          "label": "Primary Use",
          "value": "Under-packing / underlay blanket"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Imprint Underlay Blanket (0.50–1.50 mm NBR) | Paras Products",
      "seoDescription": "Imprint Underlay black NBR ground under-packing blanket in 0.50, 0.70, 1.00, 1.30, and 1.50 mm thicknesses.",
      "updatedAt": "2026-12-30T15:39:10.039Z"
    },
    {
      "id": "prod-tn-adonis",
      "name": "ADONIS",
      "slug": "technova-adonis-thermal-ctp-plate",
      "sku": "PP-CTP-ADN",
      "categorySlug": "ctp-plates",
      "subCategory": "Thermal Plates",
      "brandSlug": "technova",
      "shortDescription": "World's most robust negative thermal CtP plate for extra long-run commercial, packaging, and UV-ink printing.",
      "description": "TechNova ADONIS is a negative thermal CtP plate manufactured in technical collaboration with Agfa-Gevaert N.V. Engineered for high-end, extra long-run commercial and packaging printing, UV-ink compatibility without baking, and alcohol-free 'Green' printing.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Extra Long-Run Commercial Printing",
        "Packaging Printing",
        "UV-Ink Printing (Unbaked)",
        "Alcohol-Free Green Printing"
      ],
      "features": [
        "World's most robust negative thermal CtP plate",
        "Manufactured in technical collaboration with Agfa-Gevaert N.V.",
        "High resolution with unmatched UV-ink run-length capability without baking",
        "Supports alcohol-free 'Green' pressroom printing"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Thermal Plates"
        },
        {
          "label": "Plate Type",
          "value": "Negative Thermal CtP Plate"
        },
        {
          "label": "Technical Collaboration",
          "value": "Agfa-Gevaert N.V."
        },
        {
          "label": "UV-Ink Compatibility",
          "value": "Yes (unbaked)"
        },
        {
          "label": "Primary Segments",
          "value": "Commercial & Packaging"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TechNova ADONIS Negative Thermal CtP Plate | Paras Products",
      "seoDescription": "TechNova ADONIS negative thermal CtP plate for extra long-run commercial, packaging, and UV-ink printing.",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-athena",
      "name": "Athena",
      "slug": "technova-athena-thermal-ctp-plate",
      "sku": "PP-CTP-ATH",
      "categorySlug": "ctp-plates",
      "subCategory": "Thermal Plates",
      "brandSlug": "technova",
      "shortDescription": "Extra long-run positive thermal CtP plate delivering 1–99% dot resolution at 200 lpi and 300,000 unbaked impressions.",
      "description": "TechNova Athena is a thermally exposed, positive-acting digital CtP plate designed for demanding extra long-run sheetfed and web offset jobs, including stochastic screening. Rated for 300,000 impressions without baking (longer when baked).",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Long-Run Commercial Sheetfed",
        "Web Offset Applications",
        "Stochastic Screening Jobs"
      ],
      "features": [
        "Extra long-run positive-acting thermal CtP plate",
        "1% – 99% dot resolution at 200 lpi",
        "Up to 300,000 impressions without baking (longer when baked)",
        "Office-light handling (avoid direct sunlight)"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Thermal Plates"
        },
        {
          "label": "Plate Type",
          "value": "Positive-Acting Thermal CtP Plate"
        },
        {
          "label": "Gauge",
          "value": "0.28 mm & 0.30 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "830 nm"
        },
        {
          "label": "Exposure Energy",
          "value": "120 – 130 mJ/cm²"
        },
        {
          "label": "Resolution",
          "value": "1% – 99% dot @ 200 lpi"
        },
        {
          "label": "Image Colour",
          "value": "Blue"
        },
        {
          "label": "Run-Length",
          "value": "300,000 impressions unbaked (bakeable)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TechNova Athena Thermal CtP Plate (0.28 / 0.30 mm) | Paras Products",
      "seoDescription": "TechNova Athena extra long-run positive thermal CtP plate (830 nm, 300,000 impressions unbaked).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-elite",
      "name": "Elite",
      "slug": "technova-elite-thermal-ctp-plate",
      "sku": "PP-CTP-ELT",
      "categorySlug": "ctp-plates",
      "subCategory": "Thermal Plates",
      "brandSlug": "technova",
      "shortDescription": "World's most robust double-layer thermal CtP plate with UV-ink compatibility and extra long unbaked runs.",
      "description": "TechNova Elite is a double-layer thermal CtP plate manufactured in technical collaboration with Agfa-Gevaert N.V. Engineered for high-resolution commercial and packaging presses needing extra long runs without baking, UV-ink endurance, and alcohol-free 'Green' printing.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "High-End Long-Run Printing",
        "Commercial & Packaging",
        "UV-Ink Press Runs",
        "Alcohol-Free Green Printing"
      ],
      "features": [
        "World's most robust double-layer thermal CtP plate",
        "Technical collaboration with Agfa-Gevaert N.V.",
        "Extra long runs without baking",
        "Exceptional UV-ink run-length endurance"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Thermal Plates"
        },
        {
          "label": "Plate Type",
          "value": "Double-Layer Thermal CtP Plate"
        },
        {
          "label": "Technical Collaboration",
          "value": "Agfa-Gevaert N.V."
        },
        {
          "label": "UV-Ink Compatibility",
          "value": "Yes (high endurance)"
        },
        {
          "label": "Primary Segments",
          "value": "Commercial & Packaging"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "TechNova Elite Thermal CtP Plate | Paras Products",
      "seoDescription": "TechNova Elite double-layer thermal CtP plate for high-resolution, UV-compatible, extra long-run printing.",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-kratos-tzp",
      "name": "Kratos TZP",
      "slug": "technova-kratos-tzp-zero-process-ctp-plate",
      "sku": "PP-CTP-KRT",
      "categorySlug": "ctp-plates",
      "subCategory": "Thermal Plates",
      "brandSlug": "technova",
      "shortDescription": "World's most robust zero-process thermal CtP plate for Direct-On-Press (DoP) with up to 200,000+ impressions.",
      "description": "TechNova Kratos TZP is a two-layer, negative-acting infrared-sensitive zero-process thermal CtP plate for Direct-On-Press (DoP) workflow. Eliminates chemical processing completely while supporting long runs and UV inks on universal offset presses.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Direct-On-Press (DoP) Workflows",
        "Zero-Chemical Offset Printing",
        "Long-Run & UV-Ink Jobs"
      ],
      "features": [
        "Zero-process, Direct-On-Press (DoP) workflow — eliminates chemical processing",
        "Two-layer infrared-sensitive negative-acting high-speed coating",
        "Up to 200,000+ impressions (50,000+ with UV inks)",
        "1% – 99% dot resolution @ 200 lpi"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Thermal Plates"
        },
        {
          "label": "Plate Type",
          "value": "Zero-Process Negative Thermal CtP (DoP)"
        },
        {
          "label": "Coating",
          "value": "Two-layer, IR-sensitive, negative-acting"
        },
        {
          "label": "Gauge",
          "value": "0.28 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "830 nm"
        },
        {
          "label": "Exposure Energy",
          "value": "110 – 130 mJ/cm²"
        },
        {
          "label": "Resolution",
          "value": "1% – 99% dot @ 200 lpi"
        },
        {
          "label": "Image Colour",
          "value": "Grey"
        },
        {
          "label": "Run-Length",
          "value": "Up to 200,000+ (50,000+ UV inks)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TechNova Kratos TZP Zero-Process Thermal CtP Plate | Paras Products",
      "seoDescription": "TechNova Kratos TZP zero-process Direct-On-Press (DoP) thermal CtP plate (0.28 mm, 830 nm, 200,000+ impressions).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-midas-tst",
      "name": "Midas TST",
      "slug": "technova-midas-tst-thermal-ctp-plate",
      "sku": "PP-CTP-MDS",
      "categorySlug": "ctp-plates",
      "subCategory": "Thermal Plates",
      "brandSlug": "technova",
      "shortDescription": "High-resolution, bakeable long-run positive thermal CtP plate with scuff and scratch resistance.",
      "description": "TechNova Midas TST is a positive, long-run, high-resolution, bakeable thermal CtP plate engineered for high-scuff and scratch resistance across web offset and demanding print applications. Rated for 150,000+ impressions unbaked and up to 1 million baked (Midas TST News variant).",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Web Offset Printing",
        "Newspaper Printing",
        "High Scuff & Scratch-Resistance Runs"
      ],
      "features": [
        "Positive, high-resolution, bakeable thermal CtP plate",
        "High scuff and scratch resistance",
        "150,000+ impressions unbaked (up to 1M baked for News variant)",
        "Office-light safe handling"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Thermal Plates"
        },
        {
          "label": "Plate Type",
          "value": "Positive Bakeable Thermal CtP Plate"
        },
        {
          "label": "Gauge",
          "value": "0.28 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "830 nm"
        },
        {
          "label": "Exposure Energy",
          "value": "120 – 150 mJ/cm²"
        },
        {
          "label": "Resolution",
          "value": "1% – 99% dot @ 200 lpi"
        },
        {
          "label": "Image Colour",
          "value": "Blue"
        },
        {
          "label": "Run-Length",
          "value": "150,000+ unbaked (up to 1M baked, News variant)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "TechNova Midas TST Positive Thermal CtP Plate | Paras Products",
      "seoDescription": "TechNova Midas TST high-resolution, bakeable positive thermal CtP plate (0.28 mm, 830 nm, 150,000+ unbaked).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-vesta",
      "name": "Vesta",
      "slug": "technova-vesta-violet-ctp-plate",
      "sku": "PP-CTP-VST",
      "categorySlug": "ctp-plates",
      "subCategory": "Violet Plates",
      "brandSlug": "technova",
      "shortDescription": "Next-generation low-chem Violet photopolymer CtP plate eliminating traditional water and developers.",
      "description": "TechNova Vesta is a next-generation low-chem / chem-free Violet photopolymer CtP plate manufactured in technical collaboration with Agfa-Graphics N.V. Designed for high-quality newspaper and commercial printing with high speed, long run-lengths, and eco-friendly processing.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "High-Quality Newspaper Printing",
        "Commercial Offset Printing"
      ],
      "features": [
        "Next-generation low-chem Violet photopolymer CtP plate",
        "Technical collaboration with Agfa-Graphics N.V.",
        "Eliminates traditional water washing and harsh developers",
        "High imaging speed with long run-lengths"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Violet Plates"
        },
        {
          "label": "Plate Type",
          "value": "Low-Chem Violet Photopolymer CtP Plate"
        },
        {
          "label": "Technical Collaboration",
          "value": "Agfa-Graphics N.V."
        },
        {
          "label": "Primary Segments",
          "value": "Newspaper & Commercial"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "TechNova Vesta Low-Chem Violet CtP Plate | Paras Products",
      "seoDescription": "TechNova Vesta next-generation low-chem violet photopolymer CtP plate for newspaper and commercial printing.",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-viogreen-plus",
      "name": "VioGreen Plus",
      "slug": "technova-viogreen-plus-violet-ctp-plate",
      "sku": "PP-CTP-VGP",
      "categorySlug": "ctp-plates",
      "subCategory": "Violet Plates",
      "brandSlug": "technova",
      "shortDescription": "Chem-free high-speed negative-working Violet CtP plate designed for sustainable performance (200,000+ impressions).",
      "description": "TechNova VioGreen Plus is a chem-free, high-speed negative-working violet photopolymer CtP plate manufactured in technical collaboration with Agfa-Graphics N.V. Simple expose → pre-heat → clean-out workflow eliminates traditional water washing and harsh developers.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Newspaper Printing",
        "Sustainable Commercial Offset"
      ],
      "features": [
        "Chem-free violet photopolymer CtP plate (expose → pre-heat → clean-out)",
        "Technical collaboration with Agfa-Graphics N.V.",
        "1% – 99% dots; 200 lpi AM, 240 lpi Hybrid",
        "Over 200,000 impressions under recommended press conditions"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Violet Plates"
        },
        {
          "label": "Plate Type",
          "value": "Chem-Free Negative Violet Photopolymer CtP"
        },
        {
          "label": "Gauge",
          "value": "0.28 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "405 nm Violet diode"
        },
        {
          "label": "Resolution",
          "value": "1% – 99% (200 lpi AM, 240 lpi Hybrid)"
        },
        {
          "label": "Image Colour",
          "value": "Blue"
        },
        {
          "label": "Processing",
          "value": "Expose → Pre-heat → Clean-out"
        },
        {
          "label": "Run-Length",
          "value": "Over 200,000 impressions"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TechNova VioGreen Plus Chem-Free Violet CtP Plate | Paras Products",
      "seoDescription": "TechNova VioGreen Plus chem-free violet CtP plate (0.28 mm, 405 nm, 200,000+ impressions).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-viostar-plus",
      "name": "VioStar Plus",
      "slug": "technova-viostar-plus-violet-ctp-plate",
      "sku": "PP-CTP-VSP",
      "categorySlug": "ctp-plates",
      "subCategory": "Violet Plates",
      "brandSlug": "technova",
      "shortDescription": "High-resolution Violet photopolymer CtP plate delivering up to 400,000 unbaked impressions (150,000 with UV inks).",
      "description": "TechNova VioStar Plus is a second-generation high-resolution violet photopolymer CtP plate manufactured in technical collaboration with Agfa-Gevaert N.V. Delivers print quality matching thermal plates for demanding commercial and offset printing runs.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Electro-chemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Commercial Offset Printing",
        "Long-Run Sheetfed",
        "UV-Ink Jobs"
      ],
      "features": [
        "Second-generation high-resolution violet photopolymer plate",
        "Technical collaboration with Agfa-Gevaert N.V.",
        "Up to 400,000 impressions unbaked (bakeable for longer runs)",
        "Up to 150,000 impressions unbaked with UV inks"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Violet Plates"
        },
        {
          "label": "Plate Type",
          "value": "Violet Photopolymer CtP Plate"
        },
        {
          "label": "Gauges",
          "value": "0.15 mm, 0.20 mm, 0.28 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "405 nm Violet diode"
        },
        {
          "label": "Resolution",
          "value": "1% – 99% (200 lpi AM, 240 lpi Hybrid)"
        },
        {
          "label": "Image Colour",
          "value": "Blue"
        },
        {
          "label": "Processing",
          "value": "Pre-heat, pre-wash, wet processing"
        },
        {
          "label": "Run-Length",
          "value": "Up to 400,000 unbaked (150,000 UV unbaked)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "TechNova VioStar Plus Violet CtP Plate | Paras Products",
      "seoDescription": "TechNova VioStar Plus high-resolution violet photopolymer CtP plate (405 nm, up to 400,000 unbaked impressions).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-eros",
      "name": "Eros",
      "slug": "technova-eros-uv-ctp-plate",
      "sku": "PP-CTP-ERS",
      "categorySlug": "ctp-plates",
      "subCategory": "UV Plates",
      "brandSlug": "technova",
      "shortDescription": "Third-generation positive-working UV CtP plate for consistent, long-run printing (405 nm, FM capable).",
      "description": "TechNova Eros is a third-generation positive-working UV CtP plate coated on electrochemically grained and anodised litho-grade aluminium. Built for consistent, long-run printing with 2%–98% dot reproduction at 200 lpi and FM screening capability.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Litho-Grade Electrochemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Consistent Long-Run UV CtP Printing",
        "Commercial Offset",
        "FM Screening"
      ],
      "features": [
        "Third-generation positive-working UV CtP plate",
        "2% – 98% dot reproduction at 200 lpi; FM screening capable",
        "Up to 100,000 impressions unbaked",
        "Compatible with baking (Thermotect/RC510) for extended run-lengths"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "UV Plates"
        },
        {
          "label": "Plate Type",
          "value": "3rd-Gen Positive-Working UV CtP Plate"
        },
        {
          "label": "Gauges",
          "value": "0.15 mm, 0.28 mm, 0.30 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "405 nm UV laser diode"
        },
        {
          "label": "Resolution",
          "value": "2% – 98% @ 200 lpi (FM capable)"
        },
        {
          "label": "Run-Length",
          "value": "Up to 100,000 unbaked (bakeable)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "TechNova Eros UV CtP Plate (405 nm) | Paras Products",
      "seoDescription": "TechNova Eros 3rd-generation positive UV CtP plate (0.15/0.28/0.30 mm, 405 nm, FM capable).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-tn-spartan",
      "name": "Spartan",
      "slug": "technova-spartan-uv-ctp-plate",
      "sku": "PP-CTP-SPT",
      "categorySlug": "ctp-plates",
      "subCategory": "UV Plates",
      "brandSlug": "technova",
      "shortDescription": "Rugged third-generation positive-working UV CtP plate built for demanding high-resolution press runs.",
      "description": "TechNova Spartan is a rugged third-generation positive-working UV CtP plate on electrochemically grained and anodised litho-grade aluminium. Designed for demanding press runs needing high-resolution 405 nm UV imaging up to 1230 mm plate width.",
      "image": "/images/cat-uv-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per plate",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Litho-Grade Electrochemically Grained & Anodised Aluminium"
      ],
      "applications": [
        "Demanding Commercial Runs",
        "Wide-Format Offset Presses",
        "FM Screening"
      ],
      "features": [
        "Rugged third-generation positive-working UV CtP plate",
        "Maximum plate width up to 1230 mm",
        "2% – 98% dots at 200 lpi; FM screening capable",
        "Up to 100,000 impressions unbaked (bakeable with Thermotect/RC510)"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "UV Plates"
        },
        {
          "label": "Plate Type",
          "value": "3rd-Gen Positive-Working UV CtP Plate"
        },
        {
          "label": "Gauges",
          "value": "0.15 mm & 0.28 mm"
        },
        {
          "label": "Max Width",
          "value": "1230 mm"
        },
        {
          "label": "Spectral Sensitivity",
          "value": "405 nm UV laser diode"
        },
        {
          "label": "Resolution",
          "value": "2% – 98% @ 200 lpi (FM capable)"
        },
        {
          "label": "Image Colour",
          "value": "Blue"
        },
        {
          "label": "Run-Length",
          "value": "Up to 100,000 unbaked (bakeable)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TechNova Spartan UV CtP Plate (Max 1230 mm) | Paras Products",
      "seoDescription": "TechNova Spartan rugged 3rd-generation UV CtP plate (0.15 & 0.28 mm, max width 1230 mm, 405 nm).",
      "updatedAt": "2026-12-30T15:49:11.180Z"
    },
    {
      "id": "prod-jv-rp11101",
      "name": "RP 111-01 — Dry Lamination Adhesive",
      "slug": "jivanjor-rp-111-01-lamination",
      "sku": "PP-JV-RP11101",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Excellent Bond, Excellent Gloss & Excellent Heat Resistance. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "description": "JIVANJOR RP 111-01 (Lamination). Excellent Bond, Excellent Gloss & Excellent Heat Resistance. Application: Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "PET",
        "m-PET",
        "BOPP (Clear/Matt)",
        "Paper / Paper Board"
      ],
      "applications": [
        "Dry Lamination",
        "Folding Boxes",
        "Rigid Boxes",
        "Book Covers"
      ],
      "features": [
        "Excellent Bond",
        "Excellent Gloss & Excellent Heat Resistance"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 111-01"
        },
        {
          "label": "Sub-category",
          "value": "Lamination"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "50 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "16 – 20 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 111-01 Dry Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 111-01 (Lamination): Excellent Bond, Excellent Gloss & Excellent Heat Resistance. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11102",
      "name": "RP 111-02 — Dry Lamination Adhesive",
      "slug": "jivanjor-rp-111-02-lamination",
      "sku": "PP-JV-RP11102",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Superior Bond Strength, Great Shine & Good Heat Resistance. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for robust adhesion.",
      "description": "JIVANJOR RP 111-02 (Lamination). Superior Bond Strength, Great Shine & Good Heat Resistance. Application: Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for robust adhesion.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "PET",
        "m-PET",
        "BOPP (Clear/Matt)",
        "Paper / Paper Board"
      ],
      "applications": [
        "Dry Lamination",
        "Commercial Printing",
        "Folding Cartons"
      ],
      "features": [
        "Superior Bond Strength",
        "Great Shine & Good Heat Resistance"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 111-02"
        },
        {
          "label": "Sub-category",
          "value": "Lamination"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "50 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "16 – 20 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 111-02 Dry Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 111-02 (Lamination): Superior Bond Strength, Great Shine & Good Heat Resistance. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for robust adhesion.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11103",
      "name": "RP 111-03 — Dry Lamination Adhesive",
      "slug": "jivanjor-rp-111-03-lamination",
      "sku": "PP-JV-RP11103",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "High Bond Strength & High Gloss. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for versatile needs.",
      "description": "JIVANJOR RP 111-03 (Lamination). High Bond Strength & High Gloss. Application: Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for versatile needs.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "PET",
        "m-PET",
        "BOPP (Clear/Matt)",
        "Paper / Paper Board"
      ],
      "applications": [
        "Dry Lamination",
        "Paper Plates",
        "Book Covers",
        "Rigid Boxes"
      ],
      "features": [
        "High Bond Strength & High Gloss"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 111-03"
        },
        {
          "label": "Sub-category",
          "value": "Lamination"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "48 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "15 – 20 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 111-03 Dry Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 111-03 (Lamination): High Bond Strength & High Gloss. Dry lamination for PET / m-PET / BOPP (Clear/Matt) to printed / unprinted Paper / Paper board for versatile needs.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11201",
      "name": "RP 112-01 — Wet Lamination Adhesive",
      "slug": "jivanjor-rp-112-01-lamination",
      "sku": "PP-JV-RP11201",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "High bond strength, High heat resistance & Excellent Gloss. Wet lamination for PET / m-PET / BOPP films (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "description": "JIVANJOR RP 112-01 (Lamination). High bond strength, High heat resistance & Excellent Gloss. Application: Wet lamination for PET / m-PET / BOPP films (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "PET",
        "m-PET",
        "BOPP (Clear/Matt)",
        "Paper / Paper Board"
      ],
      "applications": [
        "Wet Lamination",
        "Folding Boxes",
        "Commercial Prints"
      ],
      "features": [
        "High bond strength",
        "High heat resistance & Excellent Gloss"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 112-01"
        },
        {
          "label": "Sub-category",
          "value": "Lamination"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "52.5 ± 1.5"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "1200 – 2000 cPs (Brookfield RVT#2 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 112-01 Wet Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 112-01 (Lamination): High bond strength, High heat resistance & Excellent Gloss. Wet lamination for PET / m-PET / BOPP films (Clear/Matt) to printed / unprinted Paper / Paper board.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11501",
      "name": "RP 115-01 — Mono Carton Side Gluing Adhesive",
      "slug": "jivanjor-rp-115-01-mono-cartons",
      "sku": "PP-JV-RP11501",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "For laminated / aqua coated cartons, Excellent green bond, High bond strength & Low absorption on kraft papers. Side gluing and liner/window attachments by wheel / stereo applicator (also Paper Converting, E-commerce Paper Bags & Courier Bags).",
      "description": "JIVANJOR RP 115-01 (Mono Cartons). For laminated / aqua coated cartons, Excellent green bond, High bond strength & Low absorption on kraft papers. Application: Side gluing and liner/window attachments by wheel / stereo applicator (also Paper Converting, E-commerce Paper Bags & Courier Bags).",
      "image": "/images/catalogue/jivanjor-rp-11501.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "5 kg",
        "50 kg",
        "200 kg"
      ],
      "substrates": [
        "Laminated Board",
        "Aqua-Coated Cartons",
        "Kraft Paper"
      ],
      "applications": [
        "Mono Cartons",
        "Paper Converting",
        "Bags & Sacks",
        "Paper Courier Bags"
      ],
      "features": [
        "For laminated / aqua coated cartons",
        "Excellent green bond",
        "High bond strength & Low absorption on kraft papers"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 115-01"
        },
        {
          "label": "Sub-category",
          "value": "Mono Cartons"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "57 ± 2"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "3000 – 4500 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 115-01 Mono Carton Side Gluing Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 115-01 (Mono Cartons): For laminated / aqua coated cartons, Excellent green bond, High bond strength & Low absorption on kraft papers. Side gluing and liner/window attachments by wheel / stereo applicator (also Paper Converting, E-commerce Paper Bags & Courier Bags).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11503",
      "name": "RP 115-03 — High-Bond Carton & Low-Dyne Adhesive",
      "slug": "jivanjor-rp-115-03-mono-cartons",
      "sku": "PP-JV-RP11503",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "For Laminated / Aqua Coated Cartons, High Green Bond, Excellent Bond Strength & Heat Resistance, Excellent results on Low Dyne Surface Films. Side gluing and liner / window attachment by wheel / stereo applicator (also Paper Converting, Bags & Sacks, Courier Bags).",
      "description": "JIVANJOR RP 115-03 (Mono Cartons). For Laminated / Aqua Coated Cartons, High Green Bond, Excellent Bond Strength & Heat Resistance, Excellent results on Low Dyne Surface Films. Application: Side gluing and liner / window attachment by wheel / stereo applicator (also Paper Converting, Bags & Sacks, Courier Bags).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Laminated Board",
        "Aqua-Coated Cartons",
        "Low-Dyne Surface Films"
      ],
      "applications": [
        "Mono Cartons",
        "Paper Converting",
        "Bags & Sacks",
        "Paper Courier Bags"
      ],
      "features": [
        "For Laminated / Aqua Coated Cartons",
        "High Green Bond",
        "Excellent Bond Strength & Heat Resistance",
        "Excellent results on Low Dyne Surface Films"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 115-03"
        },
        {
          "label": "Sub-category",
          "value": "Mono Cartons"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "57 ± 2"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "3000 – 4500 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 115-03 High-Bond Carton & Low-Dyne Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 115-03 (Mono Cartons): For Laminated / Aqua Coated Cartons, High Green Bond, Excellent Bond Strength & Heat Resistance, Excellent results on Low Dyne Surface Films. Side gluing and liner / window attachment by wheel / stereo applicator (also Paper Converting, Bags & Sacks, Courier Bags).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11502",
      "name": "RP 115-02 — Nozzle Grade Side & Lock-Bottom Adhesive",
      "slug": "jivanjor-rp-115-02-mono-cartons",
      "sku": "PP-JV-RP11502",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "For Laminated / Aqua Cartons, High Bond Strength & High Heat Resistance. Nozzle grade for side gluing, lock bottom, window & line attachment using stereo applicator (also Glued-Lap & E-commerce Paper Bags).",
      "description": "JIVANJOR RP 115-02 (Mono Cartons). For Laminated / Aqua Cartons, High Bond Strength & High Heat Resistance. Application: Nozzle grade for side gluing, lock bottom, window & line attachment using stereo applicator (also Glued-Lap & E-commerce Paper Bags).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Laminated Board",
        "Aqua-Coated Cartons"
      ],
      "applications": [
        "Mono Cartons",
        "Glued-Lap",
        "Paper Bags for E-Commerce"
      ],
      "features": [
        "For Laminated / Aqua Cartons",
        "High Bond Strength & High Heat Resistance"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 115-02"
        },
        {
          "label": "Sub-category",
          "value": "Mono Cartons"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "55 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "700 – 900 cPs (Brookfield RVT#2 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 115-02 Nozzle Grade Side & Lock-Bottom Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 115-02 (Mono Cartons): For Laminated / Aqua Cartons, High Bond Strength & High Heat Resistance. Nozzle grade for side gluing, lock bottom, window & line attachment using stereo applicator (also Glued-Lap & E-commerce Paper Bags).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11505",
      "name": "RP 115-05 — High-Speed Kraft & Courier Bag Adhesive",
      "slug": "jivanjor-rp-115-05-mono-cartons",
      "sku": "PP-JV-RP11505",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Excellent Green Bond, High Bond Strength & High Heat Resistance on Kraft, Fast Bonding for High-Speed machines. Side seaming for paper courier envelopes by nozzle / stereo applicator, water-based tubing & handle gluing (also Glued-Lap & Bags & Sacks).",
      "description": "JIVANJOR RP 115-05 (Mono Cartons). Excellent Green Bond, High Bond Strength & High Heat Resistance on Kraft, Fast Bonding for High-Speed machines. Application: Side seaming for paper courier envelopes by nozzle / stereo applicator, water-based tubing & handle gluing (also Glued-Lap & Bags & Sacks).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Kraft Paper",
        "Paper Courier Envelopes"
      ],
      "applications": [
        "Mono Cartons",
        "Glued-Lap",
        "Bags & Sacks",
        "Paper Courier Bags"
      ],
      "features": [
        "Excellent Green Bond",
        "High Bond Strength & High Heat Resistance on Kraft",
        "Fast Bonding for High-Speed machines"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 115-05"
        },
        {
          "label": "Sub-category",
          "value": "Mono Cartons"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "47 ± 2"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "1600 – 2000 cPs (Brookfield RVT#2 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 115-05 High-Speed Kraft & Courier Bag Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 115-05 (Mono Cartons): Excellent Green Bond, High Bond Strength & High Heat Resistance on Kraft, Fast Bonding for High-Speed machines. Side seaming for paper courier envelopes by nozzle / stereo applicator, water-based tubing & handle gluing (also Glued-Lap & Bags & Sacks).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11506",
      "name": "RP 115-06 — Fine Nozzle Side & Lock-Bottom Adhesive",
      "slug": "jivanjor-rp-115-06-mono-cartons",
      "sku": "PP-JV-RP11506",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Lower viscosity for Fine Nozzle Applicators, Excellent Bond for difficult surfaces. Side gluing and lock bottom using fine nozzle applicator.",
      "description": "JIVANJOR RP 115-06 (Mono Cartons). Lower viscosity for Fine Nozzle Applicators, Excellent Bond for difficult surfaces. Application: Side gluing and lock bottom using fine nozzle applicator.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Difficult / Coated Surfaces",
        "Carton Board"
      ],
      "applications": [
        "Mono Cartons",
        "Fine Nozzle Gluing"
      ],
      "features": [
        "Lower viscosity for Fine Nozzle Applicators",
        "Excellent Bond for difficult surfaces"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 115-06"
        },
        {
          "label": "Sub-category",
          "value": "Mono Cartons"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "53.5 ± 1.5"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "400 – 600 cPs (Brookfield RVT#2 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 115-06 Fine Nozzle Side & Lock-Bottom Adhesive | Paras Products",
      "seoDescription": "JIVANJOR RP 115-06 (Mono Cartons): Lower viscosity for Fine Nozzle Applicators, Excellent Bond for difficult surfaces. Side gluing and lock bottom using fine nozzle applicator.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11203",
      "name": "RP 112-03 — Flute Lamination Adhesive (Premium Grade)",
      "slug": "jivanjor-rp-112-03-litho-lamination-fluting-",
      "sku": "PP-JV-RP11203",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Litho Lamination (Fluting)",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "High Green Bond, Excellent Bond Strength. Premium-grade flute lamination, board building & side seaming of paper liner (also Glued-Lap & PP Bags).",
      "description": "JIVANJOR RP 112-03 (Litho Lamination (Fluting)). High Green Bond, Excellent Bond Strength. Application: Premium-grade flute lamination, board building & side seaming of paper liner (also Glued-Lap & PP Bags).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Corrugated Flute",
        "Kraft Board",
        "Paper Liner"
      ],
      "applications": [
        "Litho Lamination (Fluting)",
        "Glued-Lap",
        "PP Bags Liner Fixation"
      ],
      "features": [
        "High Green Bond",
        "Excellent Bond Strength"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 112-03"
        },
        {
          "label": "Sub-category",
          "value": "Litho Lamination (Fluting)"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "37 ± 3"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "2000 – 4000 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 112-03 Flute Lamination Adhesive (Premium Grade) | Paras Products",
      "seoDescription": "JIVANJOR RP 112-03 (Litho Lamination (Fluting)): High Green Bond, Excellent Bond Strength. Premium-grade flute lamination, board building & side seaming of paper liner (also Glued-Lap & PP Bags).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-rp11204",
      "name": "RP 112-04 — Flute Lamination Adhesive (Economical Grade)",
      "slug": "jivanjor-rp-112-04-litho-lamination-fluting-",
      "sku": "PP-JV-RP11204",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Litho Lamination (Fluting)",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Economical Grade with High Stiffness, Good Rheological Properties for very high-speed automatic flute lamination. E-fluting, honeycomb making & lamination, kraft-to-kraft, paper core making, flute lamination, and board building.",
      "description": "JIVANJOR RP 112-04 (Litho Lamination (Fluting)). Economical Grade with High Stiffness, Good Rheological Properties for very high-speed automatic flute lamination. Application: E-fluting, honeycomb making & lamination, kraft-to-kraft, paper core making, flute lamination, and board building.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Kraft Paper",
        "Corrugated Flutes",
        "Board-to-Board"
      ],
      "applications": [
        "E-Fluting",
        "Honeycomb Making",
        "Paper Core Making",
        "Board Building"
      ],
      "features": [
        "Economical Grade with High Stiffness",
        "Good Rheological Properties for very high-speed automatic flute lamination"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "RP 112-04"
        },
        {
          "label": "Sub-category",
          "value": "Litho Lamination (Fluting)"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "20 ± 2"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "1500 – 2500 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR RP 112-04 Flute Lamination Adhesive (Economical Grade) | Paras Products",
      "seoDescription": "JIVANJOR RP 112-04 (Litho Lamination (Fluting)): Economical Grade with High Stiffness, Good Rheological Properties for very high-speed automatic flute lamination. E-fluting, honeycomb making & lamination, kraft-to-kraft, paper core making, flute lamination, and board building.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fp11602",
      "name": "FP 116-02 — Flexible Packaging Lamination Adhesive",
      "slug": "jivanjor-fp-116-02-dry-semi-dry-wet-laminations",
      "sku": "PP-JV-FP11602",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Dry / Semi-Dry / Wet Laminations",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Excellent immediate Green Bond, Excellent Bond Strength, Excellent Heat Resistance. Wet / Semi-Dry / Dry lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "description": "JIVANJOR FP 116-02 (Dry / Semi-Dry / Wet Laminations). Excellent immediate Green Bond, Excellent Bond Strength, Excellent Heat Resistance. Application: Wet / Semi-Dry / Dry lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Paper",
        "Plain PET",
        "m-PET",
        "Al Foil",
        "m-CPP",
        "BOPP"
      ],
      "applications": [
        "Dry Lamination",
        "Semi-Dry Lamination",
        "Wet Lamination"
      ],
      "features": [
        "Excellent immediate Green Bond",
        "Excellent Bond Strength",
        "Excellent Heat Resistance"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FP 116-02"
        },
        {
          "label": "Sub-category",
          "value": "Dry / Semi-Dry / Wet Laminations"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "45 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "14 – 18 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "JIVANJOR FP 116-02 Flexible Packaging Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FP 116-02 (Dry / Semi-Dry / Wet Laminations): Excellent immediate Green Bond, Excellent Bond Strength, Excellent Heat Resistance. Wet / Semi-Dry / Dry lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fp11604",
      "name": "FP 116-04 — Paper-to-Film & Sandwich Lamination Adhesive",
      "slug": "jivanjor-fp-116-04-dry-semi-dry-wet-laminations",
      "sku": "PP-JV-FP11604",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Dry / Semi-Dry / Wet Laminations",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "High Green Bond, High Bond Strength & High Heat Resistance. Wet / Semi-Dry lamination for paper to film and paper sandwich lamination between films (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "description": "JIVANJOR FP 116-04 (Dry / Semi-Dry / Wet Laminations). High Green Bond, High Bond Strength & High Heat Resistance. Application: Wet / Semi-Dry lamination for paper to film and paper sandwich lamination between films (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Paper",
        "Plain PET",
        "m-PET",
        "Al Foil",
        "m-CPP",
        "BOPP"
      ],
      "applications": [
        "Wet / Semi-Dry Lamination",
        "Paper Sandwich Lamination"
      ],
      "features": [
        "High Green Bond",
        "High Bond Strength & High Heat Resistance"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FP 116-04"
        },
        {
          "label": "Sub-category",
          "value": "Dry / Semi-Dry / Wet Laminations"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "44 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "15 – 20 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR FP 116-04 Paper-to-Film & Sandwich Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FP 116-04 (Dry / Semi-Dry / Wet Laminations): High Green Bond, High Bond Strength & High Heat Resistance. Wet / Semi-Dry lamination for paper to film and paper sandwich lamination between films (Plain PET, m-PET, Al foil, m-CPP or BOPP).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fp11605",
      "name": "FP 116-05 — Non-Curly PET-to-Paper Lamination Adhesive",
      "slug": "jivanjor-fp-116-05-dry-semi-dry-wet-laminations",
      "sku": "PP-JV-FP11605",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Dry / Semi-Dry / Wet Laminations",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Non-Curly Laminate properties along with Excellent Green Bond. Wet / Semi-Dry lamination for printed / plain PET to paper.",
      "description": "JIVANJOR FP 116-05 (Dry / Semi-Dry / Wet Laminations). Non-Curly Laminate properties along with Excellent Green Bond. Application: Wet / Semi-Dry lamination for printed / plain PET to paper.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Printed / Plain PET",
        "Paper"
      ],
      "applications": [
        "Wet Lamination",
        "Semi-Dry Lamination",
        "Non-Curly Laminates"
      ],
      "features": [
        "Non-Curly Laminate properties along with Excellent Green Bond"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FP 116-05"
        },
        {
          "label": "Sub-category",
          "value": "Dry / Semi-Dry / Wet Laminations"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "45 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "14 – 18 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR FP 116-05 Non-Curly PET-to-Paper Lamination Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FP 116-05 (Dry / Semi-Dry / Wet Laminations): Non-Curly Laminate properties along with Excellent Green Bond. Wet / Semi-Dry lamination for printed / plain PET to paper.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fp11801",
      "name": "FP 118-01 — Wet Lamination Paper-to-Film Adhesive",
      "slug": "jivanjor-fp-118-01-dry-semi-dry-wet-laminations",
      "sku": "PP-JV-FP11801",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Dry / Semi-Dry / Wet Laminations",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Excellent Wet Tack and High Bond Strength. Wet lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP).",
      "description": "JIVANJOR FP 118-01 (Dry / Semi-Dry / Wet Laminations). Excellent Wet Tack and High Bond Strength. Application: Wet lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP).",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Paper",
        "Plain PET",
        "m-PET",
        "Al Foil",
        "m-CPP"
      ],
      "applications": [
        "Wet Lamination",
        "Flexible Packaging"
      ],
      "features": [
        "Excellent Wet Tack and High Bond Strength"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FP 118-01"
        },
        {
          "label": "Sub-category",
          "value": "Dry / Semi-Dry / Wet Laminations"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "42 ± 1"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "16 – 20 sec (Ford Cup B4)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR FP 118-01 Wet Lamination Paper-to-Film Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FP 118-01 (Dry / Semi-Dry / Wet Laminations): Excellent Wet Tack and High Bond Strength. Wet lamination for paper to film (Plain PET, m-PET, Al foil, m-CPP).",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fp11802",
      "name": "FP 118-02 — Wet Lamination Paper-to-Al Foil Adhesive",
      "slug": "jivanjor-fp-118-02-dry-semi-dry-wet-laminations",
      "sku": "PP-JV-FP11802",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Dry / Semi-Dry / Wet Laminations",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Excellent Wet Tack and Excellent Bond Strength. Wet lamination for paper to aluminium foil.",
      "description": "JIVANJOR FP 118-02 (Dry / Semi-Dry / Wet Laminations). Excellent Wet Tack and Excellent Bond Strength. Application: Wet lamination for paper to aluminium foil.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Paper",
        "Aluminium Foil"
      ],
      "applications": [
        "Wet Lamination",
        "Paper to Al Foil"
      ],
      "features": [
        "Excellent Wet Tack and Excellent Bond Strength"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FP 118-02"
        },
        {
          "label": "Sub-category",
          "value": "Dry / Semi-Dry / Wet Laminations"
        },
        {
          "label": "%Solid @ 120°C / 2 hrs",
          "value": "55 ± 2"
        },
        {
          "label": "Viscosity @ 30°C",
          "value": "2500 – 4500 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR FP 118-02 Wet Lamination Paper-to-Al Foil Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FP 118-02 (Dry / Semi-Dry / Wet Laminations): Excellent Wet Tack and Excellent Bond Strength. Wet lamination for paper to aluminium foil.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-jv-fph11701",
      "name": "FPH 117-01 — Hardener for WB Adhesive",
      "slug": "jivanjor-fph-117-01-hardener",
      "sku": "PP-JV-FPH11701",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Hardener",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Solvent-free, water-dispersible poly-isocyanate based on HDI, improves heat resistance of laminate. Solvent-free, water-dispersible crosslinking agent for two-component waterborne flexible packaging adhesives.",
      "description": "JIVANJOR FPH 117-01 (Hardener). Solvent-free, water-dispersible poly-isocyanate based on HDI, improves heat resistance of laminate. Application: Solvent-free, water-dispersible crosslinking agent for two-component waterborne flexible packaging adhesives.",
      "image": "/images/catalogue/jivanjor-hardener.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "50 kg Drum",
        "200 kg Drum"
      ],
      "substrates": [
        "Compatible 2K Waterborne Base Adhesives"
      ],
      "applications": [
        "2K Waterborne Adhesive Crosslinking",
        "Flexible Packaging Lamination"
      ],
      "features": [
        "Solvent-free",
        "water-dispersible poly-isocyanate based on HDI",
        "improves heat resistance of laminate"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "FPH 117-01"
        },
        {
          "label": "Sub-category",
          "value": "Hardener"
        },
        {
          "label": "%NCO Content",
          "value": "16.8 – 17.8"
        },
        {
          "label": "Viscosity @ 25°C",
          "value": "1600 – 3000 cPs (Brookfield RVT#3 @ 20 rpm)"
        },
        {
          "label": "Standard Pack Sizes",
          "value": "50 kg & 200 kg drums"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "JIVANJOR FPH 117-01 Hardener for WB Adhesive | Paras Products",
      "seoDescription": "JIVANJOR FPH 117-01 (Hardener): Solvent-free, water-dispersible poly-isocyanate based on HDI, improves heat resistance of laminate. Solvent-free, water-dispersible crosslinking agent for two-component waterborne flexible packaging adhesives.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-cl-quiklock-ch",
      "name": "QUIKLOCK CH Grades — Perfect Book Binding",
      "slug": "chemline-quiklock-ch-perfect-book-binding",
      "sku": "PP-CL-QLCH",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Book Binding & Jelly Glues",
      "brandSlug": "chemline",
      "shortDescription": "Hotmelt bookbinding adhesive grades for high-speed perfect binding machines on coated and art papers.",
      "description": "QUIKLOCK CH Grades from Chemline are suited for all kinds of high-speed Perfect Book Binding machines including Muller Martini, Kolbus, Welbound, and Wholenberg. Delivers strong performance on Coated Paper / Art Paper and other paper-to-paper bonding applications.",
      "image": "/images/catalogue/chemline-quiklock-bag.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Coated Paper",
        "Art Paper",
        "Paper-to-Paper"
      ],
      "applications": [
        "Perfect Book Binding",
        "High-Speed Binders (Muller Martini, Kolbus, Welbound, Wholenberg)",
        "Paper-to-Paper Bonding"
      ],
      "features": [
        "Free flowing melt characteristics with good machinability and spreading",
        "Flexible, higher coverage, and strong bonding",
        "Low odor and fumes during usage",
        "Spine maintains flexibility across extreme hot or cold environments"
      ],
      "specs": [
        {
          "label": "Series",
          "value": "QUIKLOCK CH Grades"
        },
        {
          "label": "Sub-category",
          "value": "Book Binding & Jelly Glues"
        },
        {
          "label": "Compatible Machines",
          "value": "Muller Martini, Kolbus, Welbound, Wholenberg"
        },
        {
          "label": "Key Substrates",
          "value": "Coated Paper / Art Paper"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Chemline QUIKLOCK CH Grades Perfect Book Binding Adhesive | Paras Products",
      "seoDescription": "Chemline QUIKLOCK CH hotmelt grades for Muller Martini, Kolbus, Welbound, and Wholenberg perfect book binding lines.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-cl-quiklock-gc3560",
      "name": "QUIKLOCK GC 3560 F(12) W — Jelly Glue",
      "slug": "chemline-quiklock-gc-3560-jelly-glue",
      "sku": "PP-CL-GC3560",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Book Binding & Jelly Glues",
      "brandSlug": "chemline",
      "shortDescription": "Odor-free, light-color, high-tack jelly glue for hard cover book case making and rigid box making.",
      "description": "QUIKLOCK GC 3560 F(12) W from Chemline is suitable for hard cover book case making and rigid box making on semiautomatic and manual machines including Emichi, Kolbus, Horrouf, Memory (hard case making) and Eureka, Yoko Bobost, Zhongke, Megabound, Unison, and Unistar (box making).",
      "image": "/images/catalogue/chemline-quiklock-gc3560-box.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Rigid Board",
        "Book Case Cover Stock",
        "Specialty Papers"
      ],
      "applications": [
        "Hard Cover Book Case Making",
        "Rigid Box Making"
      ],
      "features": [
        "Odor-free, light color & high tack product",
        "Free flowing melt characteristics & good spreading",
        "Performs well under ambient conditions of humidity and temperature",
        "Superior bond formation, medium open time & fast drying"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "QUIKLOCK GC 3560 F(12) W"
        },
        {
          "label": "Sub-category",
          "value": "Book Binding & Jelly Glues"
        },
        {
          "label": "Hard Case Machines",
          "value": "Emichi, Kolbus, Horrouf, Memory"
        },
        {
          "label": "Box Making Machines",
          "value": "Eureka, Yoko Bobost, Zhongke, Megabound, Unison, Unistar"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline QUIKLOCK GC 3560 F(12) W Jelly Glue | Paras Products",
      "seoDescription": "Odor-free, high-tack Chemline QUIKLOCK GC 3560 F(12) W jelly glue for hard cover book cases and rigid box making.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-cl-chemicryl-dl",
      "name": "CHEMICRYL DL Series — Dry Lamination Adhesive",
      "slug": "chemline-chemicryl-dl-dry-lamination-adhesive",
      "sku": "PP-CL-CDL",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "chemline",
      "shortDescription": "Odorless acrylic copolymer dry lamination adhesive for BOPP, PET, PVC, and Met films up to 60–80 m/min.",
      "description": "CHEMICRYL DL Series from Chemline is an acrylic copolymer-based dry lamination adhesive for laminating Clear BOPP & PET, PVC, Met PET, Met BOPP, and Matt BOPP films to printed paper / duplex board on automatic dry lamination machines (Bilhoffer, Paper Plast, Wenchuan, Yii Lee) up to 60–80 m/min.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Clear BOPP & PET",
        "PVC",
        "Met PET & Met BOPP",
        "Matt BOPP",
        "Printed Paper / Duplex Board"
      ],
      "applications": [
        "Automatic Dry Lamination",
        "Carton Manufacturing",
        "Book Binding"
      ],
      "features": [
        "Suitable for dark prints & matt films with no tarnishing of gold prints",
        "Better performance for creasing, embossing & guttering; printed shades unaffected",
        "Odorless, water clean-up & high degree of non-foaming",
        "No wrinkles on ageing up to 80°C for 2 hrs with PET film; online slitting capable"
      ],
      "specs": [
        {
          "label": "Series",
          "value": "CHEMICRYL DL Series"
        },
        {
          "label": "Sub-category",
          "value": "Lamination"
        },
        {
          "label": "Chemistry",
          "value": "Acrylic Copolymer (Water-based)"
        },
        {
          "label": "Line Speed",
          "value": "Up to 60 – 80 m/min"
        },
        {
          "label": "Compatible Machines",
          "value": "Bilhoffer, Paper Plast, Wenchuan, Yii Lee"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline CHEMICRYL DL Dry Lamination Adhesive | Paras Products",
      "seoDescription": "Odorless acrylic copolymer CHEMICRYL DL Series dry lamination adhesive for automatic laminators up to 60–80 m/min.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-cl-quikbarrier",
      "name": "QUIKBARRIER™ WPC4502HS / WPC4502NS",
      "slug": "chemline-quikbarrier-wpc4502hs-wpc4502ns",
      "sku": "PP-CL-WPC4502",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Food Barrier Coatings",
      "brandSlug": "chemline",
      "shortDescription": "PFAS-free, plastic-free, compostable & repulpable water-based barrier coatings for sustainable food packaging.",
      "description": "Chemline QUIKBARRIER™ WPC4502HS (heat sealable) and WPC4502NS (non-sealable) are CIPET-certified water-based barrier coatings providing protection against moisture, oil, grease, and heat for paper cups, kraft & white paper pouches, pizza boxes, food wrapping papers, and paper straws.",
      "image": "/images/cat-liquid-inks.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Food-Grade Paper & Kraft Board",
        "Cup Stock",
        "Wrapping Paper"
      ],
      "applications": [
        "Paper Cups (WPC4502HS)",
        "Kraft & White Paper Pouches (WPC4502HS)",
        "Paper Straws (WPC4502HS)",
        "Pizza Boxes & Food Wrapping (WPC4502NS)"
      ],
      "features": [
        "Heat sealable (WPC4502HS) & non-sealable (WPC4502NS) variants",
        "PFAS-free, plastic-free, compostable, and repulpable (CIPET certified)",
        "Excellent moisture, oil, grease, and heat barrier",
        "Solvent-free and food contact safe"
      ],
      "specs": [
        {
          "label": "Grades",
          "value": "WPC4502HS (Heat Sealable) / WPC4502NS (Non-Sealable)"
        },
        {
          "label": "Sub-category",
          "value": "Food Barrier Coatings"
        },
        {
          "label": "Certification",
          "value": "PFAS-free, Plastic-free, Compostable, Repulpable (CIPET)"
        },
        {
          "label": "Safety",
          "value": "Solvent-free, Food Contact Safe"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Chemline QUIKBARRIER WPC4502HS / WPC4502NS Barrier Coatings | Paras Products",
      "seoDescription": "PFAS-free, CIPET-certified compostable water-based food packaging barrier coatings for paper cups, pouches, pizza boxes, and straws.",
      "updatedAt": "2026-12-30T15:55:58.004Z"
    },
    {
      "id": "prod-cl-tape-masking",
      "name": "Masking Tape (QUIKTACK®)",
      "slug": "chemline-quiktack-masking-tape",
      "sku": "PP-CL-TP01",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "Multi-purpose pressure-sensitive crepe paper masking tape resistant to solvents and paints with clean removal.",
      "description": "QUIKTACK® Masking Tape from Chemline is a high-performance multi-purpose paper tape with pressure-sensitive adhesive designed for painting, surface protection, hardware, wood, and general industrial masking. Resistant to strong solvents and paints, easily tearable, and removes cleanly without tearing.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "Custom cutting sizes & log rolls on request"
      ],
      "substrates": [
        "Plastic",
        "Metal",
        "Wood",
        "Painted Surfaces"
      ],
      "applications": [
        "Painting & Masking",
        "Surface Protection",
        "Hardware & Wood"
      ],
      "features": [
        "No edge lifting and good holding power",
        "Resistant to strong solvents and paints",
        "Easily tearable and will not tear while removing",
        "All cutting sizes and log rolls available as per requirement"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Brand Series",
          "value": "QUIKTACK®"
        },
        {
          "label": "Adhesive",
          "value": "Pressure-Sensitive Adhesive"
        },
        {
          "label": "Formats",
          "value": "All cutting sizes & log rolls"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline QUIKTACK Masking Tape | Paras Products",
      "seoDescription": "Solvent-resistant QUIKTACK multi-purpose masking tape with no edge lifting and clean removal.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-bopp",
      "name": "BOPP Tape (QUIKTACK®)",
      "slug": "chemline-quiktack-bopp-tape",
      "sku": "PP-CL-TP02",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "High-tack BOPP carton sealing tape in brown and transparent variants for pilfer-proof packaging in all weather.",
      "description": "QUIKTACK® BOPP (Bi-Axially Oriented Polypropylene) tapes from Chemline feature in-house developed high-tack adhesive for secure, pilfer-proof packaging, bundling, and general industrial use across all weather conditions.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "Custom cutting sizes & log rolls on request"
      ],
      "substrates": [
        "Corrugated Cartons",
        "Shipping Boxes",
        "Packaging Films"
      ],
      "applications": [
        "Carton Sealing",
        "Bundling",
        "General Industrial Packaging"
      ],
      "features": [
        "High-tack adhesive for secure, pilfer-proof packaging",
        "Excellent tack and clarity",
        "Weather resistant — performs in all conditions",
        "Available in brown and transparent variants"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Brand Series",
          "value": "QUIKTACK®"
        },
        {
          "label": "Variants",
          "value": "Brown & Transparent"
        },
        {
          "label": "Formats",
          "value": "All cutting sizes & log rolls"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Chemline QUIKTACK BOPP Carton Sealing Tape | Paras Products",
      "seoDescription": "High-tack brown and transparent QUIKTACK BOPP tapes for pilfer-proof carton sealing and bundling.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-ds-tissue",
      "name": "Double Sided Tissue Tape",
      "slug": "chemline-double-sided-tissue-tape",
      "sku": "PP-CL-TP03",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "High-tack non-woven double-sided tissue tape for bonding paper, foams, felts, plastics, foils, and textiles.",
      "description": "Chemline Double Sided Tissue Tape is made from non-woven tissue coated with solvent-based, hotmelt synthetic, or acrylic rubber adhesive laminated with release paper. Versatile across household, automotive, commercial, and industrial mounting, splicing, and laminating.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Paper",
        "Foams",
        "Felts",
        "Plastics",
        "Foils",
        "Textiles"
      ],
      "applications": [
        "Lightweight Mounting",
        "Splicing",
        "Laminating & Fixing"
      ],
      "features": [
        "High tack on both sides for superior bonding",
        "Suitable for paper, foams, felts, plastics, foils & textiles",
        "Cushioning and gap-filling properties",
        "Strong bonding even on uneven surfaces"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Backing",
          "value": "Non-woven tissue with release paper"
        },
        {
          "label": "Adhesive Options",
          "value": "Solvent-based / Hotmelt synthetic / Acrylic rubber"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline Double Sided Tissue Tape | Paras Products",
      "seoDescription": "High-tack double sided tissue tape for mounting, splicing, and bonding paper, foams, plastics, and textiles.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-heat-seal",
      "name": "Heat Seal Corner Tape",
      "slug": "chemline-heat-seal-corner-tape",
      "sku": "PP-CL-TP04",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "Heat-activated paper- and polyester-based corner tape for rigid boxes, cell phone boxes, food & sweet boxes.",
      "description": "Chemline Heat Seal Corner Tape forms a strong heat-activated bond for rigid box making, direct mail, bank notes, cell phone boxes, food boxes, and sweet boxes. Available in both paper-based and polyester-based variants.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Rigid Carton Board",
        "Kraft Board",
        "Specialty Box Wrap"
      ],
      "applications": [
        "Cell Phone & Rigid Boxes",
        "Food & Sweet Boxes",
        "Direct Mail & Bank Notes"
      ],
      "features": [
        "Heat-activated strong bonding seal",
        "Available in 2 types: Paper-based and Polyester-based",
        "Purpose-built for automatic rigid box corner taping"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Activation",
          "value": "Heat Activated"
        },
        {
          "label": "Types",
          "value": "Paper-based & Polyester-based"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline Heat Seal Corner Tape (Paper & PET) | Paras Products",
      "seoDescription": "Paper-based and polyester-based heat seal corner tape for rigid, mobile, food, and sweet box making.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-paper-sa",
      "name": "Paper Tape (Self Adhesive)",
      "slug": "chemline-paper-tape-self-adhesive",
      "sku": "PP-CL-TP05",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "Recyclable HMPSA self-adhesive paper tape in plain and printed variants for eco-friendly box sealing.",
      "description": "Chemline Self-Adhesive Paper Tape (HMPSA-based) applies quickly and neatly from a dispenser directly to boxes and packages. Eco-friendly and recyclable substitute for filmic tapes, offered in plain and printed paper variants across multiple widths.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "Multiple widths on request"
      ],
      "substrates": [
        "Cardboard Boxes",
        "Corrugated Cartons",
        "Shipping Parcels"
      ],
      "applications": [
        "Shipping & Transit Sealing",
        "Eco-Friendly Box Packaging"
      ],
      "features": [
        "HMPSA-based quick dispenser application",
        "Eco-friendly and recyclable substitute for filmic tapes",
        "Available in plain and printed variants"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Adhesive",
          "value": "HMPSA (Self-Adhesive)"
        },
        {
          "label": "Variants",
          "value": "Plain & Printed Paper Tape"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline Self-Adhesive Paper Tape | Paras Products",
      "seoDescription": "Recyclable HMPSA self-adhesive paper tape in plain and printed variants for carton sealing and shipping.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-paper-remoist",
      "name": "Paper Tape (Remoistenable / Water Activated)",
      "slug": "chemline-paper-tape-remoistenable",
      "sku": "PP-CL-TP06",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "Bio-degradable, tamper-evident water-activated gummed kraft paper tape for corrugated boxes and core veneer.",
      "description": "Chemline Remoistenable (Water-Activated) Paper Tape features a paper backing with a gummed high-tack water-activated modified polymer adhesive. Forms a tamper-evident seal that shreds if pulled before delivery, ideal for corrugated boxes, recycled boxes, and core veneer.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Corrugated Boxes",
        "Recycled Cartons",
        "Core Veneer / Wood"
      ],
      "applications": [
        "Tamper-Evident Carton Sealing",
        "Recycled Boxes",
        "Core Veneer"
      ],
      "features": [
        "Environment-friendly, bio-degradable & recyclable",
        "Forms a secure tamper-evident seal that shreds if opened",
        "Moistened adhesive bonds strongly to porous surfaces & wood",
        "Easy to open cleanly without cutting tools"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Adhesive",
          "value": "Water-Activated Gummed Modified Polymer"
        },
        {
          "label": "Eco Profile",
          "value": "Bio-degradable & Recyclable"
        },
        {
          "label": "Security",
          "value": "Tamper-evident seal"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline Remoistenable Water-Activated Paper Tape | Paras Products",
      "seoDescription": "Tamper-evident, bio-degradable water-activated paper tape for corrugated cartons, recycled boxes, and core veneer.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-cl-tape-kraft-sa",
      "name": "Kraft Paper Tape Self Adhesive",
      "slug": "chemline-kraft-paper-tape-self-adhesive",
      "sku": "PP-CL-TP07",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Industrial Tapes",
      "brandSlug": "chemline",
      "shortDescription": "Eco-friendly self-adhesive kraft paper tape for strong, recyclable carton sealing in transit and shipping.",
      "description": "Chemline Kraft Paper Tape (Self-Adhesive HMPSA-based) combines high-grade kraft paper with strong self-adhesive performance for sealing cartons and packages across shipping, transit, and sustainable packaging workflows. Recyclable substitute to plastic/filmic tapes.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "Multiple widths on request"
      ],
      "substrates": [
        "Kraft Cartons",
        "Corrugated Boxes",
        "E-Commerce Parcels"
      ],
      "applications": [
        "Shipping & Transit Boxes",
        "Sustainable Carton Sealing"
      ],
      "features": [
        "Made from high-grade kraft paper & HMPSA adhesive",
        "Recyclable, eco-friendly alternative to filmic tapes",
        "Available in plain and printed options"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Industrial Tapes"
        },
        {
          "label": "Backing",
          "value": "Kraft Paper"
        },
        {
          "label": "Adhesive",
          "value": "HMPSA (Self-Adhesive)"
        },
        {
          "label": "Variants",
          "value": "Plain & Printed"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Chemline Kraft Paper Tape Self Adhesive | Paras Products",
      "seoDescription": "Eco-friendly self-adhesive kraft paper tape for recyclable carton sealing and e-commerce shipping.",
      "updatedAt": "2026-12-30T16:04:42.873Z"
    },
    {
      "id": "prod-dsw-round",
      "name": "Deuco Round Stitching Wire",
      "slug": "deuco-round-stitching-wire",
      "sku": "PP-DSW-RND",
      "categorySlug": "stitching-wire",
      "subCategory": "Round Wire",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Electro-galvanized & hot-dip round stitching wire (18–28 ISWG / 1.22–0.37 mm) for high-speed bookbinding and printing.",
      "description": "Deuco Round Stitching Wire (European Standard, Indian Stitching Wire) engineered for high-speed printing and bookbinding machines with optimized surface lubrication and strong adhesive ZN / SN coating. Available from 18 ISWG (1.22 mm) to 28 ISWG (0.37 mm) on plastic spools (2–90 kg) and coils (2–50 kg).",
      "image": "/images/catalogue/deuco-stitching-wire-spool.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "2 kg",
        "3 kg",
        "4 kg",
        "5 kg",
        "10 kg",
        "15 kg",
        "40 kg",
        "90 kg"
      ],
      "substrates": [
        "Books & Notebooks",
        "Magazines & Catalogues",
        "Pamphlets"
      ],
      "applications": [
        "Saddle Stitching",
        "High-Speed Bookbinding",
        "Commercial Print Finishing"
      ],
      "features": [
        "Optimized surface lubrication for jam-free high-speed stitching",
        "Strong adhesive ZN / SN galvanized coating",
        "Tight dimensional tolerances (-0.02 / +0.01 mm to -0.02 / +0.00 mm)",
        "Available in plastic spools (2–90 kg) and coils (2–50 kg)"
      ],
      "specs": [
        {
          "label": "Wire Type",
          "value": "Round Stitching Wire (Electro-Galvanized / Hot-Dip)"
        },
        {
          "label": "18–21 ISWG",
          "value": "1.22 mm | 1.05 mm | 0.91 mm | 0.81 mm"
        },
        {
          "label": "22–25 ISWG",
          "value": "0.71 mm | 0.61 mm | 0.56 mm | 0.50 mm"
        },
        {
          "label": "26 & 28 ISWG",
          "value": "0.46 mm | 0.37 mm"
        },
        {
          "label": "Spool Capacities",
          "value": "2, 3, 4, 5, 10, 15, 40 & 90 kg"
        },
        {
          "label": "Coil Capacities",
          "value": "2, 5, 15, 20, 25, 40 & 50 kg"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Deuco Round Stitching Wire (18–28 ISWG) | Paras Products",
      "seoDescription": "Galvanized Deuco round stitching wire from 18 ISWG (1.22 mm) to 28 ISWG (0.37 mm) on 2–90 kg spools.",
      "updatedAt": "2026-12-30T16:09:24.009Z"
    },
    {
      "id": "prod-dsw-broad-flat",
      "name": "Deuco Broad Flat Stitching Wire",
      "slug": "deuco-broad-flat-stitching-wire",
      "sku": "PP-DSW-BF",
      "categorySlug": "stitching-wire",
      "subCategory": "Flat Wire",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Evenly spooled broad flat stitching wire (1.42×0.50 mm to 2.50×0.71 mm) for corrugated cartons and packaging boxes.",
      "description": "Deuco Broad Flat Stitching Wire evenly spooled with controlled cast and helix to prevent overlapping, kinks, or waves. Widely used for corrugated cardboard and heavy-duty packaging box stitching.",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "2 kg",
        "3 kg",
        "4 kg",
        "5 kg",
        "10 kg",
        "15 kg",
        "40 kg",
        "90 kg"
      ],
      "substrates": [
        "Corrugated Cartons",
        "Heavy-Duty Shipping Boxes",
        "Packaging Board"
      ],
      "applications": [
        "Carton Box Stitching",
        "Industrial Packaging Finishing"
      ],
      "features": [
        "Controlled cast and helix prevents overlapping, kinks, or waves",
        "Evenly spooled for smooth high-speed feeding",
        "Multiple standard broad flat ISWG sizes"
      ],
      "specs": [
        {
          "label": "Wire Type",
          "value": "Broad Flat Stitching Wire"
        },
        {
          "label": "12 × 12 ISWG",
          "value": "2.50 × 0.71 mm"
        },
        {
          "label": "12 × 25 ISWG",
          "value": "2.50 × 0.50 mm"
        },
        {
          "label": "13 × 25 ISWG",
          "value": "2.36 × 0.50 mm"
        },
        {
          "label": "14 × 25 ISWG",
          "value": "2.03 × 0.50 mm"
        },
        {
          "label": "17 × 25 ISWG",
          "value": "1.42 × 0.50 mm"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Deuco Broad Flat Stitching Wire | Paras Products",
      "seoDescription": "Deuco broad flat stitching wire (2.50×0.71 mm to 1.42×0.50 mm) for corrugated carton and packaging box stitching.",
      "updatedAt": "2026-12-30T16:09:24.009Z"
    },
    {
      "id": "prod-dsw-narrow-flat",
      "name": "Deuco Narrow Flat Stitching Wire",
      "slug": "deuco-narrow-flat-stitching-wire",
      "sku": "PP-DSW-NF",
      "categorySlug": "stitching-wire",
      "subCategory": "Flat Wire",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Precision narrow flat stitching wire (1.25×1.05 mm down to 0.75×0.45 mm, Styles VIII/18 to II/24).",
      "description": "Deuco Narrow Flat Stitching Wire engineered for smooth, kink-free feeding on high-speed bookbinding, magazine, and light carton stitching machines. Available from Style VIII/18 (1.25 × 1.05 mm) down to Style II/24 (0.75 × 0.45 mm).",
      "image": "/images/cat-pressroom.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per kg",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "2 kg",
        "3 kg",
        "4 kg",
        "5 kg",
        "10 kg",
        "15 kg",
        "40 kg",
        "90 kg"
      ],
      "substrates": [
        "Books & Brochures",
        "Catalogues",
        "Light Folding Cartons"
      ],
      "applications": [
        "High-Speed Saddle Stitching",
        "Bookbinding",
        "Print Finishing"
      ],
      "features": [
        "Controlled cast and helix to prevent overlapping, kinks, or waves",
        "Available from Style VIII/18 down to Style II/24",
        "Uniform galvanized surface coating"
      ],
      "specs": [
        {
          "label": "Wire Type",
          "value": "Narrow Flat Stitching Wire"
        },
        {
          "label": "Size Range",
          "value": "1.25 × 1.05 mm (VIII/18) down to 0.75 × 0.45 mm (II/24)"
        },
        {
          "label": "Spool Capacities",
          "value": "2, 3, 4, 5, 10, 15, 40 & 90 kg"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "Deuco Narrow Flat Stitching Wire (VIII/18 to II/24) | Paras Products",
      "seoDescription": "Deuco narrow flat stitching wire from 1.25×1.05 mm down to 0.75×0.45 mm for saddle stitching and bookbinding.",
      "updatedAt": "2026-12-30T16:09:24.009Z"
    },
    {
      "id": "prod-dsw-spool-dimensions",
      "name": "Deuco Stitching Wire Spools (2–90 kg)",
      "slug": "deuco-stitching-wire-spool-dimensions",
      "sku": "PP-DSW-SPL",
      "categorySlug": "stitching-wire",
      "subCategory": "Spools & Reels",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Complete European Standard Deuco plastic spool dimension chart from 2 kg to 90 kg (Flange, Barrel, Traverse, Over All & Bore).",
      "description": "Official Deuco Stitching Wire plastic spool dimension specification chart (European Standard, Indian Stitching Wire — Catalog 15, p. 9). Covers every standard winding capacity from 2 kg through 90 kg for seamless press and stitcher head compatibility.",
      "image": "/images/catalogue/deuco-stitching-wire-spool.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per spool",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "2 kg",
        "3 kg",
        "4 kg",
        "5 kg",
        "10 kg",
        "15 kg",
        "40 kg",
        "90 kg"
      ],
      "substrates": [
        "Compatible with European & Indian Stitching Machines"
      ],
      "applications": [
        "Spool Matching & Replacement",
        "Bulk Stitching Wire Orders"
      ],
      "features": [
        "Complete 2 kg to 90 kg spool capacity range",
        "European Standard & Indian Stitching Wire dimensions",
        "Precision Flange, Barrel, Traverse, Overall Width & Bore specifications"
      ],
      "specs": [
        {
          "label": "2 kg Spool",
          "value": "Flange: 138 | Barrel: 53 | Traverse: 44 | Over All: 50 | Bore: 18.5 mm"
        },
        {
          "label": "3 kg Spool",
          "value": "Flange: 138 | Barrel: 53 | Traverse: 48 | Over All: 57 | Bore: 18.5 mm"
        },
        {
          "label": "4 kg Spool",
          "value": "Flange: 154 | Barrel: 67 | Traverse: 56 | Over All: 63 | Bore: 18.5 mm"
        },
        {
          "label": "5 kg Spool",
          "value": "Flange: 171 | Barrel: 72 | Traverse: 53 | Over All: 61.5 | Bore: 68 mm"
        },
        {
          "label": "10 kg Spool",
          "value": "Flange: 225 | Barrel: 72 | Traverse: 53 | Over All: 61.5 | Bore: 52 mm"
        },
        {
          "label": "15 kg Spool",
          "value": "Flange: 300 | Barrel: 205 | Traverse: 103 | Over All: 89.8 | Bore: 52 mm"
        },
        {
          "label": "40 kg Spool",
          "value": "Flange: 355 | Barrel: 224 | Traverse: 160 | Over All: 200 | Bore: 52 mm"
        },
        {
          "label": "90 kg Spool",
          "value": "Flange: 355 | Barrel: 220 | Traverse: — | Over All: 355 | Bore: 125 mm"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "Deuco Stitching Wire Spool Dimensions (2–90 kg) | Paras Products",
      "seoDescription": "Official Deuco stitching wire spool dimensions for 2, 3, 4, 5, 10, 15, 40, and 90 kg spools (Flange, Barrel, Traverse, Overall & Bore in mm).",
      "updatedAt": "2026-12-30T16:09:24.009Z"
    },
    {
      "id": "prod-tp-tec-plot-80-90",
      "name": "TEC-PLOT Plotter Paper (80–90 GSM)",
      "slug": "trising-tec-plot-plotter-paper-80-90-gsm",
      "sku": "PP-TP-TEC80",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "High-quality uncoated 80–90 GSM plotter paper for precision CAD drawings, architectural plans, and engineering designs.",
      "description": "TEC-PLOT Plotter Paper from Trising Papers Pvt. Ltd. is a high-quality, uncoated paper specially designed for precision plotting, drafting, and printing applications. With a standard thickness of 80 – 90 GSM, it offers excellent durability and smoothness for design studios, educational institutions, and large-format printing.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Uncoated Plotter Paper (80–90 GSM)"
      ],
      "applications": [
        "CAD Drawings",
        "Architectural Plans",
        "Engineering Designs",
        "Graphic Outputs"
      ],
      "features": [
        "Standard 80 – 90 GSM uncoated plotter paper",
        "Excellent durability and surface smoothness",
        "Reliable large-format output for studios, education & printing"
      ],
      "specs": [
        {
          "label": "Product Line",
          "value": "TEC-PLOT — Plotter Paper for Digital Imaging"
        },
        {
          "label": "Thickness",
          "value": "80 – 90 GSM"
        },
        {
          "label": "Paper Type",
          "value": "Uncoated"
        },
        {
          "label": "Manufacturer",
          "value": "Trising Papers Pvt. Ltd."
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "TEC-PLOT Plotter Paper 80–90 GSM (Trising Papers) | Paras Products",
      "seoDescription": "Trising Papers TEC-PLOT 80–90 GSM uncoated plotter paper roll for CAD drawings, architectural plans, and engineering designs.",
      "updatedAt": "2026-12-30T16:50:55.639Z"
    },
    {
      "id": "prod-tp-klaaus-80-90",
      "name": "KLAAUS® Plotter Paper (80–90 GSM)",
      "slug": "trising-klaaus-plotter-paper-80-90-gsm",
      "sku": "PP-TP-KL80",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "Premium large-format 80–90 GSM smooth plotter paper for sharp technical drawings, CAD designs, and blueprints.",
      "description": "KLAAUS® Plotter Paper from Trising Papers Pvt. Ltd. is a premium-quality large-format paper designed for professional plotting, printing, and drafting needs. With a smooth 80 – 90 GSM finish, it delivers clear, sharp, and precise outputs for technical drawings, CAD designs, engineering plans, and architectural blueprints.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Smooth Plotter Paper (80–90 GSM)"
      ],
      "applications": [
        "Technical Drawings",
        "CAD Designs",
        "Engineering Plans",
        "Architectural Blueprints"
      ],
      "features": [
        "Smooth 80 – 90 GSM finish",
        "Clear, sharp, and precise large-format plotting outputs",
        "Consistent precision, quality, and durability"
      ],
      "specs": [
        {
          "label": "Product Line",
          "value": "KLAAUS® — Plotter Paper for Digital Imaging"
        },
        {
          "label": "Thickness",
          "value": "80 – 90 GSM"
        },
        {
          "label": "Finish",
          "value": "Smooth"
        },
        {
          "label": "Manufacturer",
          "value": "Trising Papers Pvt. Ltd."
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "seoTitle": "KLAAUS Plotter Paper 80–90 GSM (Trising Papers) | Paras Products",
      "seoDescription": "Trising Papers KLAAUS 80–90 GSM large-format plotter paper for technical drawings, CAD designs, and blueprints.",
      "updatedAt": "2026-12-30T16:50:55.639Z"
    },
    {
      "id": "prod-tp-klaaus-100",
      "name": "KLAAUS® Plotter Paper (100 GSM)",
      "slug": "trising-klaaus-plotter-paper-100-gsm",
      "sku": "PP-TP-KL100",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "Imported opaque extra-smooth 100 GSM large-format plotter paper ('DO Paper') for precision drafting and blueprints.",
      "description": "KLAAUS® 100 GSM Plotter Paper (Imported Opaque 'DO PAPER' — Extra Smooth) from Trising Papers Pvt. Ltd. is a premium-quality large-format paper designed for professional plotting, printing, and drafting needs. Its smooth 100 GSM finish delivers clear, sharp, and precise outputs for technical drawings, CAD designs, engineering plans, and architectural blueprints.",
      "image": "/images/catalogue/klaaus-do-paper-100.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "610 mm × 45 mtr"
      ],
      "substrates": [
        "Imported Opaque Extra Smooth Paper (100 GSM)"
      ],
      "applications": [
        "Technical Drawings",
        "CAD Designs",
        "Engineering Plans",
        "Architectural Blueprints"
      ],
      "features": [
        "Imported opaque 'DO PAPER' with extra smooth 100 GSM finish",
        "Clear, sharp, and precise professional plotting outputs",
        "Built for consistent, durable large-format drafting results"
      ],
      "specs": [
        {
          "label": "Product Line",
          "value": "KLAAUS® — Imported Opaque 'DO PAPER'"
        },
        {
          "label": "Thickness",
          "value": "100 GSM"
        },
        {
          "label": "Finish",
          "value": "Extra Smooth"
        },
        {
          "label": "Manufacturer",
          "value": "Trising Papers Pvt. Ltd."
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "seoTitle": "KLAAUS Plotter Paper 100 GSM Opaque (Trising Papers) | Paras Products",
      "seoDescription": "Trising Papers KLAAUS 100 GSM imported opaque extra-smooth plotter paper ('DO PAPER') for CAD and architectural blueprints.",
      "updatedAt": "2026-12-30T16:50:55.639Z"
    },
    {
      "id": "prod-plx-tl-gloss",
      "name": "Polyplex Sarafil Premium Gloss Thermal Lamination Film",
      "slug": "polyplex-sarafil-premium-gloss-thermal-lamination-film",
      "sku": "PP-TL-GLOSS",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "High-clarity premium gloss thermal lamination film for commercial prints, cartons, and covers.",
      "description": "Polyplex Sarafil Premium Gloss Thermal Lamination Film engineered for brilliant gloss enhancement, reliable adhesion, and clean post-press finishing on offset and digital prints.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Commercial Prints",
        "Folding Cartons",
        "Book Covers"
      ],
      "features": [
        "Premium high-gloss finish",
        "Clean thermal adhesion & durability"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "18 mic / 27 mic / 37 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-tl-matt",
      "name": "Matt Thermal Lamination Film",
      "slug": "matt-thermal-lamination-film",
      "sku": "PP-TL-MATT",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Smooth non-glare matt thermal lamination film for books, brochures, and packaging cartons.",
      "description": "Matt Thermal Lamination Film providing an understated non-reflective finish with strong thermal bond for commercial print and packaging finishing.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Brochures",
        "Book Covers",
        "Packaging Cartons"
      ],
      "features": [
        "Smooth non-glare matt finish",
        "Reliable thermal lamination bonding"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "18 mic / 27 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-tl-silky-matt",
      "name": "Silky Matt Thermal Lamination Film",
      "slug": "silky-matt-thermal-lamination-film",
      "sku": "PP-TL-SLKM",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Refined silky matt thermal lamination film offering soft feel and elegant visual depth.",
      "description": "Silky Matt Thermal Lamination Film designed for premium catalogues, covers, and luxury cartons seeking a refined silky-matte surface finish.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Luxury Cartons",
        "Catalogues",
        "Premium Covers"
      ],
      "features": [
        "Silky matt tactile surface",
        "Consistent print clarity & protection"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "30 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-tl-velvet",
      "name": "Velvet Thermal Lamination Film",
      "slug": "velvet-thermal-lamination-film",
      "sku": "PP-TL-VLVT",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Soft-touch velvet thermal lamination film for luxury packaging, rigid boxes, and high-end covers.",
      "description": "Velvet Thermal Lamination Film delivering a plush soft-touch surface prized on cosmetic cartons, rigid gift boxes, and premium print collateral.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Rigid Box Wraps"
      ],
      "applications": [
        "Luxury Packaging",
        "Rigid Gift Boxes",
        "Cosmetic Cartons"
      ],
      "features": [
        "Velvet soft-touch finish",
        "Ideal for premium post-press embellishment"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "32 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-tl-sparkle",
      "name": "Sparkle Thermal Lamination Film",
      "slug": "sparkle-thermal-lamination-film",
      "sku": "PP-TL-SPKL",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Decorative sparkle-effect thermal lamination film for festive packaging, invitations, and retail cartons.",
      "description": "Sparkle Thermal Lamination Film adding eye-catching shimmer and surface protection to festive editions, rigid boxes, and promotional packaging.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Festive Packaging",
        "Invitations",
        "Retail Display Cartons"
      ],
      "features": [
        "Shimmering sparkle decorative effect",
        "Protective thermal film layer"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "30 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-tl-scratch-proof",
      "name": "Scratch Proof Thermal Lamination Film",
      "slug": "scratch-proof-thermal-lamination-film",
      "sku": "PP-TL-SCRP",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Abrasion-resistant scratch-proof thermal lamination film for dark solids, luxury cartons, and heavy-handling prints.",
      "description": "Scratch Proof Thermal Lamination Film built to resist scuffing, abrasion, and surface marking on dark solid ink areas, folding cartons, and high-touch book covers.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Dark Solid Prints",
        "Carton Board",
        "Book Covers"
      ],
      "applications": [
        "Luxury Cartons",
        "Books & Covers",
        "Heavy-Handling Prints"
      ],
      "features": [
        "Scratch & scuff resistant surface",
        "Protects dark solid ink coverage"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "30 mic"
        },
        {
          "label": "Width (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-ul-chromo-90x90",
      "name": "Chromo Digital 90×90 (12×18)",
      "slug": "chromo-digital-90x90-12x18",
      "sku": "PP-DS-CH90",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "Self-adhesive Chromo Digital 90×90 sticker sheets in 12×18 inch press format for short-run digital labels.",
      "description": "Chromo Digital 90×90 (12×18 in) self-adhesive sticker sheet stock for commercial digital label and sticker printing.",
      "image": "/images/catalogue/protack-pet-white.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "Chromo Paper Self-Adhesive Stock"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Commercial Printing"
      ],
      "features": [
        "90×90 Chromo Digital grade",
        "Ready 12×18 in digital sheet format"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Chromo Digital 90×90"
        },
        {
          "label": "Sheet Size",
          "value": "12×18 in"
        },
        {
          "label": "Category",
          "value": "Digital Stickers and Allied Products"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-laser-film",
      "name": "Saraprint Laser Printer Film",
      "slug": "polyplex-saraprint-laser-printer-film",
      "sku": "PP-BL-LSR",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Laser Printer Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "100 μm polyester laser printable film for making positives for PS plates, PCBs, and screen printing.",
      "description": "Polyplex Saraprint Laser Printer Film is a cost-effective, daylight-operable polyester-based laser printable film for exposing PS plates, PCBs, and screen printing positives. Thermally stable base with superior top coat for better toner adhesion, density, and registration.",
      "image": "/images/catalogue/polyplex-crown-laser-film.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "210×297 mm",
        "297×420 mm"
      ],
      "substrates": [
        "Polyester (100 μm)"
      ],
      "applications": [
        "PS Plate Positives",
        "PCB Positives",
        "Screen Printing"
      ],
      "features": [
        "Superior top coat for better toner adhesion & density",
        "Thermally stable base polyester for accurate registration",
        "Universal laser printer compatibility & daylight operation",
        "Surface treatment prevents finger marks"
      ],
      "specs": [
        {
          "label": "100LP-2M (Double Matt)",
          "value": "75/100/115 mic — 914×50m / 614×50m"
        },
        {
          "label": "100LP-1M (Single Matt)",
          "value": "100/115 mic — 914×50m / 614×50m"
        },
        {
          "label": "100LP-2M Sheets",
          "value": "100 mic — 297×420 / 210×297 mm"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-backlit-film",
      "name": "Saraprint Backlit Films",
      "slug": "polyplex-saraprint-backlit-films",
      "sku": "PP-BL-BKLT",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Translucent matte & glossy backlit polyester films (125–150 μm) with uniform light diffusion for HP Indigo, UV Latex & inkjet.",
      "description": "Polyplex Saraprint Backlit Films feature uniform light diffusion, specialized ink anchorage coating, enhanced lay-flat stability, and stretch/tear resistance for indoor and outdoor backlit displays.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Polyester (125 μm / 150 μm)"
      ],
      "applications": [
        "Outdoor Backlit Displays",
        "Light Boxes",
        "LED Signage"
      ],
      "features": [
        "Uniform light diffusion for vibrant backlit contrast",
        "Specialized coating for strong ink anchorage",
        "Stretch/tear resistant with enhanced lay-flat property"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "BL100-1M (125 μm)",
          "value": "Translucent Matte — HP Indigo, Dry Toner"
        },
        {
          "label": "BLW101-1M (150 μm)",
          "value": "Translucent Matte — UV Latex"
        },
        {
          "label": "BLW201-1G (150 μm)",
          "value": "Translucent Glossy — Water-Based Inkjet"
        },
        {
          "label": "Shelf Life / Storage",
          "value": "1 year (20–25°C, 50% ± 5% RH)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-label-face",
      "name": "Saraprint Label Face Films",
      "slug": "polyplex-saraprint-label-face-films",
      "sku": "PP-BL-LBL",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Label Face Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Ready-to-print specialty polyester label face films (matte/glossy, 36–75 μm) for digital presses, laser & inkjet.",
      "description": "Polyplex Saraprint Label Face Films offer superior thermal and dimensional stability, water/chemical resistance, and inline-primer-free digital printability. Clear PET variants enable 'clear on clear / no label look' applications.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Polyester (Matte / Glossy)"
      ],
      "applications": [
        "Digital Press Labels",
        "No-Label Look Clear PET Labels",
        "Industrial Labels"
      ],
      "features": [
        "Excellent water and chemical resistance with good ink adhesion",
        "Ready-to-print; no inline primer required for digital printing",
        "Stretch and tear resistant with smooth runnability",
        "Clear PET supports 'clear on clear / no label look'"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Label Face Films"
        },
        {
          "label": "DP100-1G Transparent",
          "value": "36, 50, 75 μm — HP Indigo Digital Press"
        },
        {
          "label": "DPW100-1G White Glossy",
          "value": "HP Indigo & Digital Label Applications"
        },
        {
          "label": "Surface Finish",
          "value": "Matte / Glossy"
        },
        {
          "label": "Shelf Life / Storage",
          "value": "1 year (20–25°C, 50% ± 5% RH)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-inkjet-film",
      "name": "Saraprint Inkjet Films",
      "slug": "polyplex-saraprint-inkjet-films",
      "sku": "PP-BL-INKJ",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Inkjet Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Single/both-side coated polyester inkjet media for positives, label face stocks, photo books, CAD & medical imaging.",
      "description": "Polyplex Saraprint Inkjet Films deliver brilliant colours, crisp resolution, instant-drying grades, water resistance, and thermal lamination compatibility across sheet and roll formats.",
      "image": "/images/catalogue/sarafil-kj100-inkjet.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "Popular sheet & roll sizes on request"
      ],
      "substrates": [
        "Coated Polyester (Single / Both Side)"
      ],
      "applications": [
        "Inkjet Positive Making",
        "Label Face Stocks",
        "Photo Books & Wedding Albums",
        "Engineering Drawings & Medical Imaging"
      ],
      "features": [
        "Brilliant colour reproduction, crisp details & strong anchorage",
        "Instant-drying & water-resistant grades available",
        "Excellent tear resistance & thermal lamination bond strength"
      ],
      "specs": [
        {
          "label": "75KJ (75 mic)",
          "value": "914×50m / 614×50m / 297×420 / 210×297"
        },
        {
          "label": "100KJ (100 mic)",
          "value": "914×50m / 614×50m / 297×420 / 210×297"
        },
        {
          "label": "75KJ100 (2LM)",
          "value": "75/100 mic — Inkjet Matte CAD Film"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-tn-novalife-backlit",
      "name": "TechNova NovaLife Backlit PET",
      "slug": "technova-novalife-backlit-pet",
      "sku": "PP-BL-TNBL",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "technova",
      "shortDescription": "NovaLife Backlit PET 190 SS (LMB 5708) & Matte Backlit 175 SS (LMB 5607) for dry toner, UV inkjet, latex & screen printing.",
      "description": "TechNova NovaLife Backlit PET series polyester films engineered for rich contrast, clarity, and colour depth across indoor stationary backlit light boxes in hotels, restaurants, and retail displays.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Polyester Film (175 μm / 190 μm)"
      ],
      "applications": [
        "Indoor Light Boxes",
        "Retail Displays",
        "Hospitality Signage"
      ],
      "features": [
        "Rich contrast, clarity & vibrant colour depth",
        "Compatible with dry toner, UV inkjet, latex & screen printing"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "Grades",
          "value": "NovaLife Backlit PET 190 SS (LMB 5708) / Matte Backlit 175 SS (LMB 5607)"
        },
        {
          "label": "Compatibility",
          "value": "Electrophotography (Dry Toner), UV Inkjet, Latex, Screen"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-tn-novajet-backlit",
      "name": "TechNova NovaJet Inkjet Backlit FrontPrint PET 125",
      "slug": "technova-novajet-inkjet-backlit-frontprint-pet-125",
      "sku": "PP-BL-TNIJ",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Inkjet Films",
      "brandSlug": "technova",
      "shortDescription": "Translucent white matte inkjet backlit front-print PET 125 (IJB 5305) for aqueous & UV inkjet LED frames.",
      "description": "TechNova NovaJet Inkjet Backlit FrontPrint PET 125 (IJB 5305) is a polyester film top-coated with a translucent white matte ink-receptive layer engineered for aqueous (dye/pigment) and UV inkjet front-printing on backlit boxes, scrollers, LED frames, and POP/POS displays.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per roll",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Polyester (125 μm Translucent White Matte)"
      ],
      "applications": [
        "Backlit Boxes",
        "Scroller Displays",
        "LED Frames",
        "POP/POS Displays"
      ],
      "features": [
        "Translucent white matte ink-receptive top coat",
        "Engineered for aqueous (dye/pigment) & UV inkjet front-printing"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Inkjet Films"
        },
        {
          "label": "Code",
          "value": "IJB 5305"
        },
        {
          "label": "Thickness",
          "value": "125 μm"
        },
        {
          "label": "Compatibility",
          "value": "Aqueous (Dye/Pigment) & UV Inkjet"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "id": "prod-plx-master-plate",
      "name": "Saraprint Polyester Master Plate",
      "slug": "polyplex-saraprint-polyester-master-plate",
      "sku": "PP-PET-PMP",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Double-side coated 100 μm polyester plate for small/mini offset printing (2000+ impressions per side).",
      "description": "Polyplex Saraprint Polyester Master Plate (100UPM100-2M) is a double-sided coated polyester plate designed for small/mini offset printing. Offers fingerprint-resistant surface coating, dimensional & thermal stability, long-lasting adhesion, and universal laser printer compatibility.",
      "image": "/images/cat-print-media.jpg",
      "indicativeMrp": null,
      "mrpUnit": "per pack",
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "packSizes": [
        "216×368 mm",
        "254×381 mm",
        "260×400 mm",
        "305×457 mm"
      ],
      "substrates": [
        "Double-Side Coated Polyester (100 μm)"
      ],
      "applications": [
        "Mini / Small Offset Printing",
        "Universal Laser Imaging"
      ],
      "features": [
        "Both-side coated for lower cost-in-use",
        "Special surface coating prevents fingerprints and marks",
        "Dimensionally stable with superior thermal stability",
        "Compatible with most laser printers"
      ],
      "specs": [
        {
          "label": "Product Code",
          "value": "100UPM100-2M"
        },
        {
          "label": "Thickness",
          "value": "100 microns"
        },
        {
          "label": "Coating",
          "value": "Double side"
        },
        {
          "label": "Print Run",
          "value": "2000+ impressions from each side"
        },
        {
          "label": "Baking Conditions",
          "value": "150°C for 45 seconds"
        },
        {
          "label": "Available Sizes",
          "value": "216×368, 254×381, 260×400, 305×457 mm"
        },
        {
          "label": "Shelf Life / Storage",
          "value": "1 year (20–25°C, 50% ± 5% RH)"
        }
      ],
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-30T16:56:55.194Z"
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-toyo-woven-yale-cyan",
      "name": "TK RO-YALE — Woven Bag Ink (5 kg)",
      "slug": "toyo-king-tk-rd-yale-cyan-woven-bags",
      "sku": "PP-TI-WB01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Ink for Woven Bags",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "artience Toyo King TK RO-YALE specialty ink formulated for woven bags (5 kg).",
      "description": "artience Toyo King TK RD-Yale Cyan ink supplied by Paras Products for woven bag printing applications.",
      "image": "/images/catalogue/toyo-yale-cyan-woven.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "5 kg"
      ],
      "substrates": [
        "PP / HDPE Woven Bags"
      ],
      "applications": [
        "Woven Bag Printing"
      ],
      "features": [
        "High colour strength",
        "Consistent ink transfer on woven substrates"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Ink for Woven Bags"
        },
        {
          "label": "Brand",
          "value": "artience Toyo King"
        },
        {
          "label": "Packaging",
          "value": "5 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-dampaflush",
      "name": "DampaFlush",
      "slug": "toyo-chemical-dampaflush",
      "sku": "PP-TC-01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Damping system cleaner — Packaging: 5 Ltr.",
      "description": "artience Toyo Ink India pressroom chemical: DampaFlush. Damping system cleaner. Available in 5 Ltr packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 Ltr"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Damping system cleaner"
      ],
      "features": [
        "Damping system cleaner",
        "Standard pack size: 5 Ltr"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Damping system cleaner"
        },
        {
          "label": "Packaging",
          "value": "5 Ltr"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-hyclean-40-ec",
      "name": "HyClean 40 / EC",
      "slug": "toyo-chemical-hyclean-40-ec",
      "sku": "PP-TC-02",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Manual wash, 40°C flash point — Packaging: 25 Ltr.",
      "description": "artience Toyo Ink India pressroom chemical: HyClean 40 / EC. Manual wash, 40°C flash point. Available in 25 Ltr packaging.",
      "image": "/images/catalogue/toyo-hyclean-ec.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "25 Ltr"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Manual wash, 40°C flash point"
      ],
      "features": [
        "Manual wash, 40°C flash point",
        "Standard pack size: 25 Ltr"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Manual wash, 40°C flash point"
        },
        {
          "label": "Packaging",
          "value": "25 Ltr"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-liowash-combi",
      "name": "LioWash COMBI",
      "slug": "toyo-chemical-liowash-combi",
      "sku": "PP-TC-03",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV wash combi — Packaging: 25 Ltr.",
      "description": "artience Toyo Ink India pressroom chemical: LioWash COMBI. UV wash combi. Available in 25 Ltr packaging.",
      "image": "/images/catalogue/toyo-hyclean-ec.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "25 Ltr"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "UV wash combi"
      ],
      "features": [
        "UV wash combi",
        "Standard pack size: 25 Ltr"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "UV wash combi"
        },
        {
          "label": "Packaging",
          "value": "25 Ltr"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-liowash-uv-e",
      "name": "LioWash UV E",
      "slug": "toyo-chemical-liowash-uv-e",
      "sku": "PP-TC-04",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV wash manual — Packaging: 25 Ltr.",
      "description": "artience Toyo Ink India pressroom chemical: LioWash UV E. UV wash manual. Available in 25 Ltr packaging.",
      "image": "/images/catalogue/toyo-hyclean-ec.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "25 Ltr"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "UV wash manual"
      ],
      "features": [
        "UV wash manual",
        "Standard pack size: 25 Ltr"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "UV wash manual"
        },
        {
          "label": "Packaging",
          "value": "25 Ltr"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-lio-iso",
      "name": "Lio-ISO",
      "slug": "toyo-chemical-lio-iso",
      "sku": "PP-TC-05",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "IPA (isopropyl alcohol) — Packaging: 25 Ltr.",
      "description": "artience Toyo Ink India pressroom chemical: Lio-ISO. IPA (isopropyl alcohol). Available in 25 Ltr packaging.",
      "image": "/images/catalogue/toyo-hyclean-ec.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "25 Ltr"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "IPA (isopropyl alcohol)"
      ],
      "features": [
        "IPA (isopropyl alcohol)",
        "Standard pack size: 25 Ltr"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "IPA (isopropyl alcohol)"
        },
        {
          "label": "Packaging",
          "value": "25 Ltr"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-equifount",
      "name": "Equifount",
      "slug": "toyo-chemical-equifount",
      "sku": "PP-TC-06",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Economy fountain solution — Packaging: 5 L.",
      "description": "artience Toyo Ink India pressroom chemical: Equifount. Economy fountain solution. Available in 5 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Economy fountain solution"
      ],
      "features": [
        "Economy fountain solution",
        "Standard pack size: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Economy fountain solution"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-ballefount",
      "name": "BalleFount",
      "slug": "toyo-chemical-ballefount",
      "sku": "PP-TC-07",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Fountain solution similar to Akron Gold — Packaging: 5 L.",
      "description": "artience Toyo Ink India pressroom chemical: BalleFount. Fountain solution similar to Akron Gold. Available in 5 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Fountain solution similar to Akron Gold"
      ],
      "features": [
        "Fountain solution similar to Akron Gold",
        "Standard pack size: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Fountain solution similar to Akron Gold"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-dampafresh-mrc",
      "name": "DampaFresh MRC",
      "slug": "toyo-chemical-dampafresh-mrc",
      "sku": "PP-TC-08",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Metering roller cleaner — Packaging: 5 L.",
      "description": "artience Toyo Ink India pressroom chemical: DampaFresh MRC. Metering roller cleaner. Available in 5 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Metering roller cleaner"
      ],
      "features": [
        "Metering roller cleaner",
        "Standard pack size: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Metering roller cleaner"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-lioiso-free",
      "name": "LioISO FREE",
      "slug": "toyo-chemical-lioiso-free",
      "sku": "PP-TC-09",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Alcohol substitute to be used along with BalleFount — Packaging: 5 L.",
      "description": "artience Toyo Ink India pressroom chemical: LioISO FREE. Alcohol substitute to be used along with BalleFount. Available in 5 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Alcohol substitute to be used along with BalleFount"
      ],
      "features": [
        "Alcohol substitute to be used along with BalleFount",
        "Standard pack size: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Alcohol substitute to be used along with BalleFount"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-blanket-reneu-uv",
      "name": "Blanket Reneu UV",
      "slug": "toyo-chemical-blanket-reneu-uv",
      "sku": "PP-TC-10",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Blanket rejuvenator for UV blankets — Packaging: 1 L.",
      "description": "artience Toyo Ink India pressroom chemical: Blanket Reneu UV. Blanket rejuvenator for UV blankets. Available in 1 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Blanket rejuvenator for UV blankets"
      ],
      "features": [
        "Blanket rejuvenator for UV blankets",
        "Standard pack size: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Blanket rejuvenator for UV blankets"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-blanket-reneu-plus",
      "name": "Blanket Reneu Plus",
      "slug": "toyo-chemical-blanket-reneu-plus",
      "sku": "PP-TC-11",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Blanket rejuvenator for conventional blankets — Packaging: 1 L.",
      "description": "artience Toyo Ink India pressroom chemical: Blanket Reneu Plus. Blanket rejuvenator for conventional blankets. Available in 1 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Blanket rejuvenator for conventional blankets"
      ],
      "features": [
        "Blanket rejuvenator for conventional blankets",
        "Standard pack size: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Blanket rejuvenator for conventional blankets"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-renewfount-af",
      "name": "RenewFount AF",
      "slug": "toyo-chemical-renewfount-af",
      "sku": "PP-TC-12",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Alcohol-free fountain solution — Packaging: 20 L.",
      "description": "artience Toyo Ink India pressroom chemical: RenewFount AF. Alcohol-free fountain solution. Available in 20 L packaging.",
      "image": "/images/catalogue/toyo-renewfount-af.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Alcohol-free fountain solution"
      ],
      "features": [
        "Alcohol-free fountain solution",
        "Standard pack size: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Alcohol-free fountain solution"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-aqualibra-web-cs",
      "name": "AquaLibra Web CS",
      "slug": "toyo-chemical-aqualibra-web-cs",
      "sku": "PP-TC-13",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Coldset fountain solution — Packaging: 20 L.",
      "description": "artience Toyo Ink India pressroom chemical: AquaLibra Web CS. Coldset fountain solution. Available in 20 L packaging.",
      "image": "/images/catalogue/toyo-renewfount-af.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Coldset fountain solution"
      ],
      "features": [
        "Coldset fountain solution",
        "Standard pack size: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Coldset fountain solution"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-alcosolv-i",
      "name": "AlcoSolv I",
      "slug": "toyo-chemical-alcosolv-i",
      "sku": "PP-TC-14",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "One-step solution, substitute of Alconil — Packaging: 20 L.",
      "description": "artience Toyo Ink India pressroom chemical: AlcoSolv I. One-step solution, substitute of Alconil. Available in 20 L packaging.",
      "image": "/images/catalogue/toyo-renewfount-af.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "One-step solution, substitute of Alconil"
      ],
      "features": [
        "One-step solution, substitute of Alconil",
        "Standard pack size: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "One-step solution, substitute of Alconil"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-glazeeraze",
      "name": "GlazeEraze",
      "slug": "toyo-chemical-glazeeraze",
      "sku": "PP-TC-15",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Roller glaze remover — Packaging: 950 gm.",
      "description": "artience Toyo Ink India pressroom chemical: GlazeEraze. Roller glaze remover. Available in 950 gm packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "950 gm"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Roller glaze remover"
      ],
      "features": [
        "Roller glaze remover",
        "Standard pack size: 950 gm"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Roller glaze remover"
        },
        {
          "label": "Packaging",
          "value": "950 gm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-glazeeraze-uv",
      "name": "GlazeEraze UV",
      "slug": "toyo-chemical-glazeeraze-uv",
      "sku": "PP-TC-16",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV roller glaze remover — Packaging: 950 gm.",
      "description": "artience Toyo Ink India pressroom chemical: GlazeEraze UV. UV roller glaze remover. Available in 950 gm packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "950 gm"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "UV roller glaze remover"
      ],
      "features": [
        "UV roller glaze remover",
        "Standard pack size: 950 gm"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "UV roller glaze remover"
        },
        {
          "label": "Packaging",
          "value": "950 gm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-caleraze",
      "name": "CalEraze",
      "slug": "toyo-chemical-caleraze",
      "sku": "PP-TC-17",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Calcium glaze remover — Packaging: 1 L.",
      "description": "artience Toyo Ink India pressroom chemical: CalEraze. Calcium glaze remover. Available in 1 L packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Calcium glaze remover"
      ],
      "features": [
        "Calcium glaze remover",
        "Standard pack size: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Calcium glaze remover"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-fluence-15c-25c-35c",
      "name": "Fluence 15C / 25C / 35C",
      "slug": "toyo-chemical-fluence-15c-25c-35c",
      "sku": "PP-TC-18",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Anti-set-off spray powder — Packaging: 1 kg.",
      "description": "artience Toyo Ink India pressroom chemical: Fluence 15C / 25C / 35C. Anti-set-off spray powder. Available in 1 kg packaging.",
      "image": "/images/catalogue/toyo-equifount.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "1 kg"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "Anti-set-off spray powder"
      ],
      "features": [
        "Anti-set-off spray powder",
        "Standard pack size: 1 kg"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "Anti-set-off spray powder"
        },
        {
          "label": "Packaging",
          "value": "1 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tc-megawash-uv-70c",
      "name": "MEGAWASH UV 70C",
      "slug": "toyo-chemical-megawash-uv-70c",
      "sku": "PP-TC-19",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Toyo Chemicals",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "High-flash-point UV press wash — Packaging: 25 L.",
      "description": "artience Toyo Ink India pressroom chemical: MEGAWASH UV 70C. High-flash-point UV press wash. Available in 25 L packaging.",
      "image": "/images/catalogue/toyo-hyclean-ec.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "25 L"
      ],
      "substrates": [
        "Offset & UV Presses"
      ],
      "applications": [
        "Pressroom Maintenance",
        "High-flash-point UV press wash"
      ],
      "features": [
        "High-flash-point UV press wash",
        "Standard pack size: 25 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Toyo Chemicals"
        },
        {
          "label": "Description",
          "value": "High-flash-point UV press wash"
        },
        {
          "label": "Packaging",
          "value": "25 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oc-rakhi",
      "name": "RAKHI — Sheetfed / Web Offset Ink (CMYK)",
      "slug": "organic-coatings-rakhi-offset-ink",
      "sku": "PP-OC-RKH",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Organic Coatings Inks",
      "brandSlug": "organic-coatings-ltd",
      "shortDescription": "Organic Coatings Ltd sheetfed/web CMYK process offset ink (20 kg / 7 kg).",
      "description": "RAKHI series process CMYK (C/M/Y/K) sheetfed and web offset printing inks manufactured by Organic Coatings Ltd.",
      "image": "/images/catalogue/organic-rakhi.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "7 kg",
        "20 kg"
      ],
      "substrates": [
        "Coated Paper",
        "Uncoated Paper",
        "Carton Board"
      ],
      "applications": [
        "Sheetfed Offset",
        "Web Offset"
      ],
      "features": [
        "Full CMYK process set (C/M/Y/K)",
        "Bulk 7 kg & 20 kg packaging"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Organic Coatings Inks"
        },
        {
          "label": "Colours",
          "value": "C / M / Y / K"
        },
        {
          "label": "Packaging",
          "value": "20 kg / 7 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oc-new-superstar",
      "name": "NEW SUPERSTAR — Sheetfed / Web Offset Ink (CMYK)",
      "slug": "organic-coatings-new-superstar-offset-ink",
      "sku": "PP-OC-NSS",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Organic Coatings Inks",
      "brandSlug": "organic-coatings-ltd",
      "shortDescription": "Organic Coatings Ltd NEW SUPERSTAR CMYK offset ink (2 kg can).",
      "description": "NEW SUPERSTAR series process CMYK (C/M/Y/K) sheetfed and web offset printing inks manufactured by Organic Coatings Ltd in 2 kg packaging.",
      "image": "/images/catalogue/organic-new-superstar.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg"
      ],
      "substrates": [
        "Coated Paper",
        "Uncoated Paper",
        "Art Card"
      ],
      "applications": [
        "Sheetfed Offset",
        "Web Offset"
      ],
      "features": [
        "Full CMYK process set (C/M/Y/K)",
        "Convenient 2 kg pack size"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Organic Coatings Inks"
        },
        {
          "label": "Colours",
          "value": "C / M / Y / K"
        },
        {
          "label": "Packaging",
          "value": "2 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-varnish-aquaseal",
      "name": "Aquaseal — Over Print Varnish",
      "slug": "chemline-varnish-aquaseal",
      "sku": "PP-CLV-01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Chemline Varnish",
      "brandSlug": "chemline",
      "shortDescription": "Chemline Over print varnish.",
      "description": "Chemline Varnish range: Aquaseal — Over Print Varnish — Over print varnish.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Printed Paper & Carton Board"
      ],
      "applications": [
        "Over print varnish"
      ],
      "features": [
        "Over print varnish"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Chemline Varnish"
        },
        {
          "label": "Application",
          "value": "Over print varnish"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-varnish-chemiseal",
      "name": "Chemiseal — Over Print Varnish",
      "slug": "chemline-varnish-chemiseal",
      "sku": "PP-CLV-02",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Chemline Varnish",
      "brandSlug": "chemline",
      "shortDescription": "Chemline Over print varnish.",
      "description": "Chemline Varnish range: Chemiseal — Over Print Varnish — Over print varnish.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Printed Paper & Carton Board"
      ],
      "applications": [
        "Over print varnish"
      ],
      "features": [
        "Over print varnish"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Chemline Varnish"
        },
        {
          "label": "Application",
          "value": "Over print varnish"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-varnish-aquagloss",
      "name": "Aquagloss — Coater OPV",
      "slug": "chemline-varnish-aquagloss",
      "sku": "PP-CLV-03",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Chemline Varnish",
      "brandSlug": "chemline",
      "shortDescription": "Chemline Over print varnish for coater applications.",
      "description": "Chemline Varnish range: Aquagloss — Coater OPV — Over print varnish for coater applications.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Printed Paper & Carton Board"
      ],
      "applications": [
        "Over print varnish for coater applications"
      ],
      "features": [
        "Over print varnish for coater applications"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Chemline Varnish"
        },
        {
          "label": "Application",
          "value": "Over print varnish for coater applications"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-varnish-aquamatt",
      "name": "Aquamatt — Coater OPV",
      "slug": "chemline-varnish-aquamatt",
      "sku": "PP-CLV-04",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Chemline Varnish",
      "brandSlug": "chemline",
      "shortDescription": "Chemline Over print varnish for coater applications.",
      "description": "Chemline Varnish range: Aquamatt — Coater OPV — Over print varnish for coater applications.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Printed Paper & Carton Board"
      ],
      "applications": [
        "Over print varnish for coater applications"
      ],
      "features": [
        "Over print varnish for coater applications"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Chemline Varnish"
        },
        {
          "label": "Application",
          "value": "Over print varnish for coater applications"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-varnish-pu-lamination-1k",
      "name": "Mono-Component PU Lamination Adhesive",
      "slug": "chemline-varnish-pu-lamination-1k",
      "sku": "PP-CLV-05",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Chemline Varnish",
      "brandSlug": "chemline",
      "shortDescription": "Chemline Paper-to-film lamination (mono-component PU based).",
      "description": "Chemline Varnish range: Mono-Component PU Lamination Adhesive — Paper-to-film lamination (mono-component PU based).",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Printed Paper & Carton Board"
      ],
      "applications": [
        "Paper-to-film lamination (mono-component PU based)"
      ],
      "features": [
        "Paper-to-film lamination (mono-component PU based)"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Chemline Varnish"
        },
        {
          "label": "Application",
          "value": "Paper-to-film lamination (mono-component PU based)"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-alconil",
      "name": "AlcoNil",
      "slug": "technova-alconil",
      "sku": "PP-TNC-01",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova AlcoNil pressroom chemical — Packaging: 20 Ltrs.",
      "description": "TechNova Imaging Systems offset chemical: AlcoNil. Available in 20 Ltrs packaging.",
      "image": "/images/catalogue/technova-alconil.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 Ltrs"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 Ltrs"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 Ltrs"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-alcozap",
      "name": "AlcoZAP",
      "slug": "technova-alcozap",
      "sku": "PP-TNC-02",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova AlcoZAP pressroom chemical — Packaging: 20 Ltrs.",
      "description": "TechNova Imaging Systems offset chemical: AlcoZAP. Available in 20 Ltrs packaging.",
      "image": "/images/catalogue/technova-alcozap.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 Ltrs"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 Ltrs"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 Ltrs"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-akron-gold",
      "name": "Akron Gold",
      "slug": "technova-akron-gold",
      "sku": "PP-TNC-03",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Akron Gold pressroom chemical — Packaging: 20 Ltrs.",
      "description": "TechNova Imaging Systems offset chemical: Akron Gold. Available in 20 Ltrs packaging.",
      "image": "/images/catalogue/technova-akrongold.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 Ltrs"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 Ltrs"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 Ltrs"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-akron-diamond",
      "name": "Akron Diamond",
      "slug": "technova-akron-diamond",
      "sku": "PP-TNC-04",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Akron Diamond pressroom chemical — Packaging: 20 Ltrs.",
      "description": "TechNova Imaging Systems offset chemical: Akron Diamond. Available in 20 Ltrs packaging.",
      "image": "/images/catalogue/technova-akrongold.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 Ltrs"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 Ltrs"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 Ltrs"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-artemas-wash",
      "name": "Artemas Wash",
      "slug": "technova-artemas-wash",
      "sku": "PP-TNC-05",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Artemas Wash pressroom chemical — Packaging: 20 Ltrs.",
      "description": "TechNova Imaging Systems offset chemical: Artemas Wash. Available in 20 Ltrs packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 Ltrs"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 Ltrs"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 Ltrs"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-amber-wash",
      "name": "Amber Wash",
      "slug": "technova-amber-wash",
      "sku": "PP-TNC-06",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Amber Wash pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: Amber Wash. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-blanket-saver",
      "name": "Blanket Saver",
      "slug": "technova-blanket-saver",
      "sku": "PP-TNC-07",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Blanket Saver pressroom chemical — Packaging: 250 gm.",
      "description": "TechNova Imaging Systems offset chemical: Blanket Saver. Available in 250 gm packaging.",
      "image": "/images/catalogue/technova-blanket-saver.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "250 gm"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 250 gm"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "250 gm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-blanket-vitaliser",
      "name": "Blanket Vitaliser",
      "slug": "technova-blanket-vitaliser",
      "sku": "PP-TNC-08",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Blanket Vitaliser pressroom chemical — Packaging: 1 L.",
      "description": "TechNova Imaging Systems offset chemical: Blanket Vitaliser. Available in 1 L packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-calkleen",
      "name": "CalKleen",
      "slug": "technova-calkleen",
      "sku": "PP-TNC-09",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova CalKleen pressroom chemical — Packaging: 500 ml.",
      "description": "TechNova Imaging Systems offset chemical: CalKleen. Available in 500 ml packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "500 ml"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 500 ml"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "500 ml"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-ctp-processor-cleaner-xtra",
      "name": "CtP Processor Cleaner Xtra",
      "slug": "technova-ctp-processor-cleaner-xtra",
      "sku": "PP-TNC-10",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova CtP Processor Cleaner Xtra pressroom chemical — Packaging: 5 L / 20 L.",
      "description": "TechNova Imaging Systems offset chemical: CtP Processor Cleaner Xtra. Available in 5 L / 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L",
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L / 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L / 20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-deepkleen-shampoo",
      "name": "DeepKleen Shampoo",
      "slug": "technova-deepkleen-shampoo",
      "sku": "PP-TNC-11",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova DeepKleen Shampoo pressroom chemical — Packaging: 500 ml.",
      "description": "TechNova Imaging Systems offset chemical: DeepKleen Shampoo. Available in 500 ml packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "500 ml"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 500 ml"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "500 ml"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-domfount-powder",
      "name": "DomFount Powder",
      "slug": "technova-domfount-powder",
      "sku": "PP-TNC-12",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova DomFount Powder pressroom chemical — Packaging: 300 gm.",
      "description": "TechNova Imaging Systems offset chemical: DomFount Powder. Available in 300 gm packaging.",
      "image": "/images/catalogue/technova-pilehi.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "300 gm"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 300 gm"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "300 gm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-econofount",
      "name": "EconoFount",
      "slug": "technova-econofount",
      "sku": "PP-TNC-13",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova EconoFount pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: EconoFount. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-ultrafount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-econowash-kr",
      "name": "EconoWash KR",
      "slug": "technova-econowash-kr",
      "sku": "PP-TNC-14",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova EconoWash KR pressroom chemical — Packaging: 20 L / 210 L.",
      "description": "TechNova Imaging Systems offset chemical: EconoWash KR. Available in 20 L / 210 L packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L",
        "210 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L / 210 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L / 210 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-elite-ud-developer",
      "name": "Elite UD Developer",
      "slug": "technova-elite-ud-developer",
      "sku": "PP-TNC-15",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Elite UD Developer pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: Elite UD Developer. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-elite-ur-replenisher",
      "name": "Elite UR Replenisher",
      "slug": "technova-elite-ur-replenisher",
      "sku": "PP-TNC-16",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Elite UR Replenisher pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: Elite UR Replenisher. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-glaze-kleen",
      "name": "Glaze Kleen",
      "slug": "technova-glaze-kleen",
      "sku": "PP-TNC-17",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Glaze Kleen pressroom chemical — Packaging: 250 gm.",
      "description": "TechNova Imaging Systems offset chemical: Glaze Kleen. Available in 250 gm packaging.",
      "image": "/images/catalogue/technova-blanket-saver.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "250 gm"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 250 gm"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "250 gm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-instakleen-uv",
      "name": "InstaKleen UV",
      "slug": "technova-instakleen-uv",
      "sku": "PP-TNC-18",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova InstaKleen UV pressroom chemical — Packaging: 1 L.",
      "description": "TechNova Imaging Systems offset chemical: InstaKleen UV. Available in 1 L packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-metkleen",
      "name": "MetKleen",
      "slug": "technova-metkleen",
      "sku": "PP-TNC-19",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova MetKleen pressroom chemical — Packaging: 1 L.",
      "description": "TechNova Imaging Systems offset chemical: MetKleen. Available in 1 L packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "1 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 1 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "1 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-novanol",
      "name": "NovaNol Xtra",
      "slug": "technova-novanol",
      "sku": "PP-TNC-20",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova NovaNol Xtra pressroom chemical — Packaging: 5 L.",
      "description": "TechNova Imaging Systems offset chemical: NovaNol Xtra. Available in 5 L packaging.",
      "image": "/images/catalogue/technova-novanol-xtra.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-plate-cleaner-gp",
      "name": "Plate Cleaner GP",
      "slug": "technova-plate-cleaner-gp",
      "sku": "PP-TNC-21",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Plate Cleaner GP pressroom chemical — Packaging: 5 L.",
      "description": "TechNova Imaging Systems offset chemical: Plate Cleaner GP. Available in 5 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-starplus-u-developer",
      "name": "StarPlus U Developer",
      "slug": "technova-starplus-u-developer",
      "sku": "PP-TNC-22",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova StarPlus U Developer pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: StarPlus U Developer. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-starplus-u-replenisher",
      "name": "StarPlus U Replenisher",
      "slug": "technova-starplus-u-replenisher",
      "sku": "PP-TNC-23",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova StarPlus U Replenisher pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: StarPlus U Replenisher. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-superfount-plus",
      "name": "SuperFount Plus",
      "slug": "technova-superfount-plus",
      "sku": "PP-TNC-24",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova SuperFount Plus pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: SuperFount Plus. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-ultrafount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-ultrafount",
      "name": "UltraFount",
      "slug": "technova-ultrafount",
      "sku": "PP-TNC-25",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova UltraFount pressroom chemical — Packaging: 5 L / 20 L.",
      "description": "TechNova Imaging Systems offset chemical: UltraFount. Available in 5 L / 20 L packaging.",
      "image": "/images/catalogue/technova-ultrafount.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L",
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L / 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L / 20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-ultrawash",
      "name": "UltraWash",
      "slug": "technova-ultrawash",
      "sku": "PP-TNC-26",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova UltraWash pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: UltraWash. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-unifin",
      "name": "Unifin",
      "slug": "technova-unifin",
      "sku": "PP-TNC-27",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Unifin pressroom chemical — Packaging: 5 L.",
      "description": "TechNova Imaging Systems offset chemical: Unifin. Available in 5 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-uv-washes",
      "name": "UV Washes",
      "slug": "technova-uv-washes",
      "sku": "PP-TNC-28",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova UV Washes pressroom chemical — Packaging: 5 L.",
      "description": "TechNova Imaging Systems offset chemical: UV Washes. Available in 5 L packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-uv-autowash-rf",
      "name": "UV Autowash RF",
      "slug": "technova-uv-autowash-rf",
      "sku": "PP-TNC-29",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova UV Autowash RF pressroom chemical — Packaging: 5 L.",
      "description": "TechNova Imaging Systems offset chemical: UV Autowash RF. Available in 5 L packaging.",
      "image": "/images/catalogue/technova-econowash-kr.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "5 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 5 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "5 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-pilehi-15c-25c-35c",
      "name": "PileHi 15C / 25C / 35C",
      "slug": "technova-pilehi-15c-25c-35c",
      "sku": "PP-TNC-30",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova PileHi 15C / 25C / 35C pressroom chemical — Packaging: 1 kg.",
      "description": "TechNova Imaging Systems offset chemical: PileHi 15C / 25C / 35C. Available in 1 kg packaging.",
      "image": "/images/catalogue/technova-pilehi.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "1 kg"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 1 kg"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "1 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-pilehi-regular-fine",
      "name": "PileHi Regular Fine",
      "slug": "technova-pilehi-regular-fine",
      "sku": "PP-TNC-31",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova PileHi Regular Fine pressroom chemical — Packaging: 1 kg.",
      "description": "TechNova Imaging Systems offset chemical: PileHi Regular Fine. Available in 1 kg packaging.",
      "image": "/images/catalogue/technova-pilehi.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "1 kg"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 1 kg"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "1 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-developer-lsp-19",
      "name": "Developer LSP 19",
      "slug": "technova-developer-lsp-19",
      "sku": "PP-TNC-32",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova Developer LSP 19 pressroom chemical — Packaging: 20 L.",
      "description": "TechNova Imaging Systems offset chemical: Developer LSP 19. Available in 20 L packaging.",
      "image": "/images/catalogue/technova-plate-cleaner-gp.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "20 L"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 20 L"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "20 L"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tn-chem-novadelete-p",
      "name": "NovaDelete P",
      "slug": "technova-novadelete-p",
      "sku": "PP-TNC-33",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Offset Chemicals",
      "brandSlug": "technova",
      "shortDescription": "TechNova NovaDelete P pressroom chemical — Packaging: 100 ml.",
      "description": "TechNova Imaging Systems offset chemical: NovaDelete P. Available in 100 ml packaging.",
      "image": "/images/catalogue/technova-metkleen.jpg",
      "mrpUnit": "per can",
      "packSizes": [
        "100 ml"
      ],
      "substrates": [
        "Offset & CtP Presses"
      ],
      "applications": [
        "Offset Pressroom Chemistry",
        "Plate & Blanket Maintenance"
      ],
      "features": [
        "Standard packaging: 100 ml"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Offset Chemicals"
        },
        {
          "label": "Packaging",
          "value": "100 ml"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-rb-tg",
      "name": "TG Rubber Blanket",
      "slug": "tg-rubber-blanket",
      "sku": "PP-RB-TG",
      "categorySlug": "rubber-blankets",
      "brandSlug": "mrt-global",
      "shortDescription": "TG compressible offset printing rubber blanket.",
      "description": "TG rubber blanket supplied by Paras Products for commercial and packaging offset printing.",
      "image": "/images/cat-pressroom.jpg",
      "mrpUnit": "per blanket",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Sheetfed & Web Offset Presses"
      ],
      "applications": [
        "Commercial Offset Printing",
        "Packaging Presses"
      ],
      "features": [
        "Consistent dot transfer and smash resistance"
      ],
      "specs": [
        {
          "label": "Type",
          "value": "TG Rubber Blanket"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-rb-combi-uv",
      "name": "COMBI UV Rubber Blanket",
      "slug": "combi-uv-rubber-blanket",
      "sku": "PP-RB-CUV",
      "categorySlug": "rubber-blankets",
      "brandSlug": "mrt-global",
      "shortDescription": "COMBI UV rubber blanket compatible with conventional and UV ink runs.",
      "description": "COMBI UV rubber blanket engineered for presses alternating between conventional and UV inks.",
      "image": "/images/cat-pressroom.jpg",
      "mrpUnit": "per blanket",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Sheetfed & Packaging Presses"
      ],
      "applications": [
        "Conventional & UV Offset Printing"
      ],
      "features": [
        "Combi compatibility for conventional & UV inks"
      ],
      "specs": [
        {
          "label": "Type",
          "value": "COMBI UV Rubber Blanket"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ctp-korean",
      "name": "Korean Offset Printing Plates",
      "slug": "korean-offset-printing-plates",
      "sku": "PP-CTP-KOR",
      "categorySlug": "ctp-plates",
      "subCategory": "Korean Plates",
      "brandSlug": "technova",
      "shortDescription": "Korean-grade offset printing CtP plates supplied across standard press sizes.",
      "description": "Korean offset printing plates supplied by Paras Products for commercial sheetfed and web offset printers.",
      "image": "/images/cat-uv-inks.jpg",
      "mrpUnit": "per plate",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Litho-Grade Aluminium"
      ],
      "applications": [
        "Commercial Offset Printing"
      ],
      "features": [
        "Available across standard press formats"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Korean Plates"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-jv-hero",
      "name": "Jubilant HERO Synthetic Resin Adhesive",
      "slug": "jubilant-hero-synthetic-resin-adhesive",
      "sku": "PP-JV-HERO",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Mono Cartons",
      "brandSlug": "jivanjor-packaging-adhesives",
      "shortDescription": "Jubilant HERO synthetic resin packaging adhesive bucket.",
      "description": "Jubilant HERO synthetic resin adhesive for packaging and industrial paper/board bonding.",
      "image": "/images/catalogue/jubilant-hero-adhesive.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "5 kg",
        "50 kg",
        "200 kg"
      ],
      "substrates": [
        "Paper",
        "Board",
        "Cartons"
      ],
      "applications": [
        "Carton Pasting",
        "General Packaging Bonding"
      ],
      "features": [
        "High-bond synthetic resin adhesive"
      ],
      "specs": [
        {
          "label": "Brand",
          "value": "Jubilant / JIVANJOR"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-gc3560-f12-f18",
      "name": "QUIKLOCK GC-3560F12 / F18 (Slow Speed)",
      "slug": "chemline-quiklock-gc-3560f12-f18",
      "sku": "PP-CL-GC1218",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Book Binding & Jelly Glues",
      "brandSlug": "chemline",
      "shortDescription": "Chemline jelly glue for slow-speed rigid box & hard cover book case making machines.",
      "description": "Chemline QUIKLOCK GC-3560F12 / F18 jelly glue formulated specifically for slow-speed hard cover case making and rigid box making machines.",
      "image": "/images/catalogue/chemline-jelly-glue.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "25 kg box"
      ],
      "substrates": [
        "Rigid Board",
        "Book Case Stock"
      ],
      "applications": [
        "Slow-Speed Case Making",
        "Rigid Box Making"
      ],
      "features": [
        "Optimised open time for slow-speed machines"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "GC-3560F12 / F18"
        },
        {
          "label": "Machine Speed",
          "value": "Slow Speed"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-gc3560-f21",
      "name": "QUIKLOCK GC-3560F21 (Medium Speed)",
      "slug": "chemline-quiklock-gc-3560f21",
      "sku": "PP-CL-GC21",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Book Binding & Jelly Glues",
      "brandSlug": "chemline",
      "shortDescription": "Chemline jelly glue for medium-speed rigid box & hard cover book case making machines.",
      "description": "Chemline QUIKLOCK GC-3560F21 jelly glue formulated for medium-speed hard cover case making and rigid box making lines.",
      "image": "/images/catalogue/chemline-jelly-glue.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "25 kg box"
      ],
      "substrates": [
        "Rigid Board",
        "Book Case Stock"
      ],
      "applications": [
        "Medium-Speed Case Making",
        "Rigid Box Making"
      ],
      "features": [
        "Balanced setting speed for medium-speed machines"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "GC-3560F21"
        },
        {
          "label": "Machine Speed",
          "value": "Medium Speed"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-gc3560-f24",
      "name": "QUIKLOCK GC-3560F24 (Slow Speed, 25 kg)",
      "slug": "chemline-quiklock-gc-3560f24",
      "sku": "PP-CL-GC24",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Book Binding & Jelly Glues",
      "brandSlug": "chemline",
      "shortDescription": "Chemline jelly glue GC-3560F24W6 (25 kg box) for slow-speed machines.",
      "description": "Chemline QUIKLOCK GC-3560F24 / GC-3560F24W6 jelly glue supplied in 25 kg net weight cartons for slow-speed case making and box making.",
      "image": "/images/catalogue/chemline-quiklock-gc3560-box.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "25 kg box"
      ],
      "substrates": [
        "Rigid Board",
        "Book Case Stock"
      ],
      "applications": [
        "Slow-Speed Case Making",
        "Rigid Box Making"
      ],
      "features": [
        "25 kg sealed industrial box",
        "Reliable tack & smooth spreading"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "GC-3560F24 / GC-3560F24W6"
        },
        {
          "label": "Net Weight",
          "value": "25.0 kg"
        },
        {
          "label": "Machine Speed",
          "value": "Slow Speed"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-cl-dl5002",
      "name": "CHEMICRYL Lamination Adhesive DL-5002 (20X)",
      "slug": "chemline-chemicryl-dl-5002-20x",
      "sku": "PP-CL-DL5002",
      "categorySlug": "packaging-adhesives-hotmelt",
      "subCategory": "Lamination",
      "brandSlug": "chemline",
      "shortDescription": "Chemline CHEMICRYL DL-5002 (20X) dry lamination adhesive drum.",
      "description": "CHEMICRYL Lamination Adhesive DL-5002 (20X) dry lamination adhesive for automatic film-to-paper/board laminating machines.",
      "image": "/images/catalogue/chemline-chemicryl-drum.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "Drum on request"
      ],
      "substrates": [
        "BOPP / PET / PVC Films",
        "Printed Paper / Board"
      ],
      "applications": [
        "Dry Lamination"
      ],
      "features": [
        "DL-5002 (20X) dry lamination grade"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "DL-5002 (20X)"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-dsw-color-spiral",
      "name": "Color Wire for Spiral",
      "slug": "color-wire-for-spiral-binding",
      "sku": "PP-DSW-COL",
      "categorySlug": "stitching-wire",
      "subCategory": "Spiral & Wire-O",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Coated colour spiral binding wire for notebooks, calendars, and diaries.",
      "description": "Colour-coated spiral wire for commercial notebook, diary, and calendar binding.",
      "image": "/images/catalogue/spiral-wire-o.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Notebooks, Diaries & Calendars"
      ],
      "applications": [
        "Spiral Binding"
      ],
      "features": [
        "Colour-coated durable finish"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Spiral & Wire-O"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-dsw-wire-o",
      "name": "Wire-O (Double Loop Binding Wire)",
      "slug": "wire-o-double-loop-binding-wire",
      "sku": "PP-DSW-WO",
      "categorySlug": "stitching-wire",
      "subCategory": "Spiral & Wire-O",
      "brandSlug": "deuco-stitch-wire",
      "shortDescription": "Double-loop Wire-O binding wire for lay-flat books, diaries, and desk calendars.",
      "description": "Wire-O double-loop binding wire supplied for commercial print finishing, calendars, and notebooks.",
      "image": "/images/catalogue/spiral-wire-o.jpg",
      "mrpUnit": "per box",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Calendars, Diaries, Manuals"
      ],
      "applications": [
        "Wire-O Binding"
      ],
      "features": [
        "Clean lay-flat binding geometry"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Spiral & Wire-O"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tp-silver-plotter",
      "name": "Silver Plotter Paper Roll",
      "slug": "silver-plotter-paper-roll",
      "sku": "PP-TP-SLV",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "Silver plotter paper roll for wide-format CAD and drafting plotters.",
      "description": "Silver plotter paper roll supplied by Paras Products for commercial CAD, architecture, and drafting.",
      "image": "/images/catalogue/klaaus-do-paper-100.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Plotter Paper"
      ],
      "applications": [
        "CAD Drawings",
        "Wide-Format Plotting"
      ],
      "features": [
        "Smooth feed on wide-format plotters"
      ],
      "specs": [
        {
          "label": "Type",
          "value": "Silver Plotter Paper Roll"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tp-skoller-plotter",
      "name": "Skoller Plotter Paper Roll (Trising Papers)",
      "slug": "skoller-plotter-paper-roll-trising",
      "sku": "PP-TP-SKL",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "Skoller plotter paper roll from Trising Papers Pvt. Ltd.",
      "description": "Skoller plotter paper roll from Trising Papers Pvt. Ltd. for engineering and architectural plotting.",
      "image": "/images/catalogue/klaaus-do-paper-100.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Plotter Paper"
      ],
      "applications": [
        "CAD Drawings",
        "Architectural Plans"
      ],
      "features": [
        "Trising Papers quality"
      ],
      "specs": [
        {
          "label": "Type",
          "value": "Skoller Plotter Paper Roll"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-tp-photo-glossy-180",
      "name": "KLAAUS Photo Glossy Paper Roll (180 GSM)",
      "slug": "klaaus-photo-glossy-paper-roll-180-gsm",
      "sku": "PP-TP-PG180",
      "categorySlug": "plotter-paper-roll",
      "brandSlug": "trising-papers",
      "shortDescription": "KLAAUS 180 GSM photo glossy inkjet roll (914 mm × 30 mtr) from Trising Papers.",
      "description": "KLAAUS Photo Glossy Paper Roll (180 GSM, 914 mm × 30 mtr) from Trising Papers Pvt. Ltd. for vivid large-format photographic prints and posters.",
      "image": "/images/catalogue/klaaus-photo-glossy-180.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914 mm × 30 mtr"
      ],
      "substrates": [
        "Glossy Photo Paper (180 GSM)"
      ],
      "applications": [
        "Photo Posters",
        "Large-Format Graphic Prints"
      ],
      "features": [
        "180 GSM high-gloss surface",
        "914 mm × 30 mtr wide-format roll"
      ],
      "specs": [
        {
          "label": "Thickness",
          "value": "180 GSM"
        },
        {
          "label": "Roll Size",
          "value": "914 mm × 30 mtr"
        },
        {
          "label": "Brand",
          "value": "KLAAUS (Trising Papers Pvt. Ltd.)"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-plx-tl-3d",
      "name": "3D Thermal Lamination Film",
      "slug": "3d-thermal-lamination-film",
      "sku": "PP-TL-3D",
      "categorySlug": "thermal-lamination-roll",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "30 μm 3D effect thermal lamination roll (11–13 in widths, 1/3 in core).",
      "description": "Polyplex Sarafil 3D Thermal Lamination Film (30 micron) available in 11, 11.5, 12, 12.5, and 13 inch widths with 1/3 inch core.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "11 in",
        "11.5 in",
        "12 in",
        "12.5 in",
        "13 in"
      ],
      "substrates": [
        "Printed Paper",
        "Art Card",
        "Carton Board"
      ],
      "applications": [
        "Luxury Cartons",
        "Covers & Decorative Packaging"
      ],
      "features": [
        "30 micron 3D effect film",
        "Core options: 1 in / 3 in"
      ],
      "specs": [
        {
          "label": "Thickness",
          "value": "30 mic"
        },
        {
          "label": "Widths (inch)",
          "value": "11 / 11.5 / 12 / 12.5 / 13"
        },
        {
          "label": "Core (inch)",
          "value": "1 / 3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-chromo-90x120",
      "name": "Chromo Digital Sticker 90×120",
      "slug": "digital-chromo-90x120",
      "sku": "PP-DS-02",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "Chromo Digital Sticker 90×120 — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "Chromo Digital Sticker 90×120 supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-white.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "Chromo Digital Sticker 90×120"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-chromo-hotmelt",
      "name": "Chromo Sticker Hotmelt",
      "slug": "digital-chromo-hotmelt",
      "sku": "PP-DS-03",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "Chromo Sticker Hotmelt — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "Chromo Sticker Hotmelt supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-white.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "Chromo Sticker Hotmelt"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-pet-gold",
      "name": "PET Gold Sticker",
      "slug": "digital-pet-gold",
      "sku": "PP-DS-04",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "PET Gold Sticker — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "PET Gold Sticker supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-gold.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "PET Gold Sticker"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-pet-silver-gloss",
      "name": "PET Silver Gloss Sticker",
      "slug": "digital-pet-silver-gloss",
      "sku": "PP-DS-05",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "PET Silver Gloss Sticker — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "PET Silver Gloss Sticker supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-silver.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "PET Silver Gloss Sticker"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-pet-clear",
      "name": "PET Clear Sticker",
      "slug": "digital-pet-clear",
      "sku": "PP-DS-06",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "PET Clear Sticker — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "PET Clear Sticker supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-clear.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "PET Clear Sticker"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-pet-white-gloss",
      "name": "PET White Gloss Sticker",
      "slug": "digital-pet-white-gloss",
      "sku": "PP-DS-07",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "PET White Gloss Sticker — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "PET White Gloss Sticker supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-pet-white.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "PET White Gloss Sticker"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-ds-kraft-sticker",
      "name": "Kraft Sticker",
      "slug": "digital-kraft-sticker",
      "sku": "PP-DS-08",
      "categorySlug": "digital-stickers-allied-products",
      "brandSlug": "unique-labels",
      "shortDescription": "Kraft Sticker — 12×18 / 13×19 in, offset sizes & roll form available.",
      "description": "Kraft Sticker supplied by Paras Products in 12×18 in and 13×19 in digital sheets, offset sizes, and roll form.",
      "image": "/images/catalogue/protack-kraft-sticker.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in",
        "Offset sizes",
        "Roll form"
      ],
      "substrates": [
        "Kraft Sticker"
      ],
      "applications": [
        "Digital Stickers",
        "Product Labels",
        "Short-Run Packaging"
      ],
      "features": [
        "Available in 12×18 & 13×19 in",
        "Offset sizes & roll form available"
      ],
      "specs": [
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        },
        {
          "label": "Formats",
          "value": "Digital sheets, offset sizes & roll form"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-ohp",
      "name": "High Transparency Film (OHP)",
      "slug": "saraprint-high-transparency-ohp-film",
      "sku": "PP-PET-OHP",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "75–250 mic OHP high-transparency PET film across standard sheet sizes.",
      "description": "Polyplex Saraprint High Transparency Film (OHP) from 75 to 250 microns in 210×297, 297×420, 305×457, 330×482, and 635×914 mm. Custom sizes available for MOQ.",
      "image": "/images/catalogue/saraprint-ohp100.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "210×297 mm",
        "297×420 mm",
        "305×457 mm",
        "330×482 mm",
        "635×914 mm"
      ],
      "substrates": [
        "Transparent Polyester (OHP)"
      ],
      "applications": [
        "OHP Presentations",
        "Graphic Arts",
        "Screen Printing"
      ],
      "features": [
        "75 to 250 micron options",
        "Customized size available for MOQ"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "75 to 250 mic"
        },
        {
          "label": "Sizes (mm)",
          "value": "210×297 / 297×420 / 305×457 / 330×482 / 635×914"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-dlm-ntr",
      "name": "DLM / NTR Non-Tearable PET Film",
      "slug": "saraprint-dlm-ntr-non-tearable-pet",
      "sku": "PP-PET-NTR",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "115 / 125 / 175 / 200 mic non-tearable digital printable PET film (12×18 / 13×19 in).",
      "description": "DLM / NTR non-tearable digital printable PET film available in 115, 125, 175, and 200 micron gauges in 12×18 and 13×19 inch sheets. Custom sizes available for MOQ.",
      "image": "/images/catalogue/saraprint-dlm-ntr.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in"
      ],
      "substrates": [
        "Non-Tearable PET Film"
      ],
      "applications": [
        "Menus",
        "Tags",
        "Manuals",
        "Digital Print Jobs"
      ],
      "features": [
        "115 / 125 / 175 / 200 micron",
        "Customized size available for MOQ"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "115 / 125 / 175 / 200 mic"
        },
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-dove-300",
      "name": "DOVE 300 (PP Synthetic Film)",
      "slug": "saraprint-dove-300-pp-synthetic",
      "sku": "PP-PET-DOVE",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "200 / 300 mic PP synthetic non-tearable digital film (12×18 / 13×19 in).",
      "description": "DOVE 300 polypropylene synthetic non-tearable digital printable film available in 200 and 300 micron gauges (12×18 / 13×19 in).",
      "image": "/images/catalogue/saraprint-dove.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "12×18 in",
        "13×19 in"
      ],
      "substrates": [
        "PP Synthetic Film"
      ],
      "applications": [
        "Digital Printing",
        "Cards & Tags",
        "Menus"
      ],
      "features": [
        "200 & 300 micron gauges",
        "Customized size available for MOQ"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "300 mic / 200 mic"
        },
        {
          "label": "Size (inch)",
          "value": "12×18 / 13×19"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-umr-master",
      "name": "UMR / USR / ULR Polyester Master Plate",
      "slug": "umr-usr-ulr-polyester-master-plate",
      "sku": "PP-PET-UMR",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "100 mic double-sided polyester master plate (216×368 / 260×400 / 305×457 mm).",
      "description": "Double-sided 100 micron polyester master plates (UMR / USR / ULR) for small and mini offset printing.",
      "image": "/images/catalogue/saraprint-marathon-plus.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "216×368 mm",
        "260×400 mm",
        "305×457 mm"
      ],
      "substrates": [
        "Double-Sided Polyester (100 μm)"
      ],
      "applications": [
        "Small / Mini Offset Printing"
      ],
      "features": [
        "Double-sided 100 micron polyester plate"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "100 mic"
        },
        {
          "label": "Sizes (mm)",
          "value": "216×368 / 260×400 / 305×457"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-marathon-plus",
      "name": "MARATHON PLUS Polyester Master Plate",
      "slug": "marathon-plus-polyester-master-plate",
      "sku": "PP-PET-MRP",
      "categorySlug": "pet-pp-films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "Extra long-run 100 mic double-sided polyester master plate (up to 5000 imp.).",
      "description": "Polyplex Saraprint MARATHON+ extra long-run double-sided polyester master plates (100 micron) for mini/small offset presses.",
      "image": "/images/catalogue/saraprint-marathon-plus.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "216×368 mm",
        "260×400 mm",
        "305×457 mm"
      ],
      "substrates": [
        "Double-Sided Polyester (100 μm)"
      ],
      "applications": [
        "Extra Long-Run Mini Offset"
      ],
      "features": [
        "100 micron double-sided extra long-run plate"
      ],
      "specs": [
        {
          "label": "Micron",
          "value": "100 mic"
        },
        {
          "label": "Sizes (mm)",
          "value": "216×368 / 260×400 / 305×457"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-clingpro",
      "name": "NovaLife ClingPro",
      "slug": "technova-clingpro",
      "sku": "PP-CLG-01",
      "categorySlug": "pet-pp-films",
      "brandSlug": "technova",
      "shortDescription": "DCC / DCW / CC (Dotted Cling Clear / Cling Clear) — Size: 330 × 482 mm.",
      "description": "TechNova NovaLife ClingPro: DCC / DCW / CC (Dotted Cling Clear / Cling Clear). Available in 330 × 482 mm.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "330 × 482 mm"
      ],
      "substrates": [
        "DCC / DCW / CC (Dotted Cling Clear / Cling Clear)"
      ],
      "applications": [
        "Cling Graphics",
        "Magnetic Signage",
        "Retail Displays"
      ],
      "features": [
        "DCC / DCW / CC (Dotted Cling Clear / Cling Clear)",
        "Size: 330 × 482 mm"
      ],
      "specs": [
        {
          "label": "Description",
          "value": "DCC / DCW / CC (Dotted Cling Clear / Cling Clear)"
        },
        {
          "label": "Size (mm)",
          "value": "330 × 482 mm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-magnopaper",
      "name": "NovaLife MagnoPaper",
      "slug": "technova-magnopaper",
      "sku": "PP-CLG-02",
      "categorySlug": "pet-pp-films",
      "brandSlug": "technova",
      "shortDescription": "MAP (Magnetic Art Paper) — Size: 330 × 482 mm.",
      "description": "TechNova NovaLife MagnoPaper: MAP (Magnetic Art Paper). Available in 330 × 482 mm.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "330 × 482 mm"
      ],
      "substrates": [
        "MAP (Magnetic Art Paper)"
      ],
      "applications": [
        "Cling Graphics",
        "Magnetic Signage",
        "Retail Displays"
      ],
      "features": [
        "MAP (Magnetic Art Paper)",
        "Size: 330 × 482 mm"
      ],
      "specs": [
        {
          "label": "Description",
          "value": "MAP (Magnetic Art Paper)"
        },
        {
          "label": "Size (mm)",
          "value": "330 × 482 mm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-magnofilm",
      "name": "NovaLife MagnoFilm",
      "slug": "technova-magnofilm",
      "sku": "PP-CLG-03",
      "categorySlug": "pet-pp-films",
      "brandSlug": "technova",
      "shortDescription": "MPP (Magnetic PP Face Film) — Size: 330 × 482 mm.",
      "description": "TechNova NovaLife MagnoFilm: MPP (Magnetic PP Face Film). Available in 330 × 482 mm.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "330 × 482 mm"
      ],
      "substrates": [
        "MPP (Magnetic PP Face Film)"
      ],
      "applications": [
        "Cling Graphics",
        "Magnetic Signage",
        "Retail Displays"
      ],
      "features": [
        "MPP (Magnetic PP Face Film)",
        "Size: 330 × 482 mm"
      ],
      "specs": [
        {
          "label": "Description",
          "value": "MPP (Magnetic PP Face Film)"
        },
        {
          "label": "Size (mm)",
          "value": "330 × 482 mm"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pet-easycling",
      "name": "NovaSign EasyCling",
      "slug": "technova-easycling",
      "sku": "PP-CLG-04",
      "categorySlug": "pet-pp-films",
      "brandSlug": "technova",
      "shortDescription": "DCC / DCW / CC — Size: 1270 × 50 × 3C.",
      "description": "TechNova NovaSign EasyCling: DCC / DCW / CC. Available in 1270 × 50 × 3C.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "1270 × 50 × 3C"
      ],
      "substrates": [
        "DCC / DCW / CC"
      ],
      "applications": [
        "Cling Graphics",
        "Magnetic Signage",
        "Retail Displays"
      ],
      "features": [
        "DCC / DCW / CC",
        "Size: 1270 × 50 × 3C"
      ],
      "specs": [
        {
          "label": "Description",
          "value": "DCC / DCW / CC"
        },
        {
          "label": "Size (mm)",
          "value": "1270 × 50 × 3C"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-postersatin-175",
      "name": "NS PosterSatin Paper 175",
      "slug": "polyplex-digiprint-ns-postersatin-175",
      "sku": "PP-PXD-01",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Poster Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS PosterSatin Paper 175 (170 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) poster media: NS PosterSatin Paper 175, thickness 170 gsm, available widths/lengths: 914×50 / 1067×50 / 1270×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×50",
        "1067×50",
        "1270×50 m"
      ],
      "substrates": [
        "NS PosterSatin Paper 175"
      ],
      "applications": [
        "Poster Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 170 gsm",
        "Widths/Lengths: 914×50 / 1067×50 / 1270×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Poster Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "170 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×50 / 1067×50 / 1270×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-uv-latex-bannermatte-175",
      "name": "UV Latex BannerMatte PET 175",
      "slug": "polyplex-digiprint-uv-latex-bannermatte-175",
      "sku": "PP-PXD-02",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Banner Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "UV Latex BannerMatte PET 175 (175 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) banner media: UV Latex BannerMatte PET 175, thickness 175 mic, available widths/lengths: 914×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×50 m"
      ],
      "substrates": [
        "UV Latex BannerMatte PET 175"
      ],
      "applications": [
        "Banner Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 175 mic",
        "Widths/Lengths: 914×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Banner Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "175 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-uv-latex-bannermatte-175",
      "name": "NS UV Latex BannerMatte PET 175",
      "slug": "polyplex-digiprint-ns-uv-latex-bannermatte-175",
      "sku": "PP-PXD-03",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Banner Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS UV Latex BannerMatte PET 175 (175 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) banner media: NS UV Latex BannerMatte PET 175, thickness 175 mic, available widths/lengths: 1270×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "1270×50 m"
      ],
      "substrates": [
        "NS UV Latex BannerMatte PET 175"
      ],
      "applications": [
        "Banner Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 175 mic",
        "Widths/Lengths: 1270×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Banner Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "175 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "1270×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-uv-bannermatte-125",
      "name": "NS UV BannerMatte PET Film 125",
      "slug": "polyplex-digiprint-ns-uv-bannermatte-125",
      "sku": "PP-PXD-04",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Banner Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS UV BannerMatte PET Film 125 (125 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) banner media: NS UV BannerMatte PET Film 125, thickness 125 mic, available widths/lengths: 914×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×50 m"
      ],
      "substrates": [
        "NS UV BannerMatte PET Film 125"
      ],
      "applications": [
        "Banner Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 125 mic",
        "Widths/Lengths: 914×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Banner Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "125 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-ecosol-matte-190",
      "name": "NS Eco-Sol Matte Opq PET 190 GB",
      "slug": "polyplex-digiprint-ns-ecosol-matte-190",
      "sku": "PP-PXD-05",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Banner Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS Eco-Sol Matte Opq PET 190 GB (190 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) banner media: NS Eco-Sol Matte Opq PET 190 GB, thickness 190 gsm, available widths/lengths: 914×50 / 1270×50 / 1370×50 / 1524×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×50",
        "1270×50",
        "1370×50",
        "1524×50 m"
      ],
      "substrates": [
        "NS Eco-Sol Matte Opq PET 190 GB"
      ],
      "applications": [
        "Banner Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 190 gsm",
        "Widths/Lengths: 914×50 / 1270×50 / 1370×50 / 1524×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Banner Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "190 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×50 / 1270×50 / 1370×50 / 1524×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-nj-backlit-frontprint-175",
      "name": "NJ Backlit FrontPrint PET 175",
      "slug": "polyplex-digiprint-nj-backlit-frontprint-175",
      "sku": "PP-PXD-06",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NJ Backlit FrontPrint PET 175 (175 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) backlit films: NJ Backlit FrontPrint PET 175, thickness 175 mic, available widths/lengths: 305×30 / 610×30 / 914×30 / 1270×30 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "305×30",
        "610×30",
        "914×30",
        "1270×30 m"
      ],
      "substrates": [
        "NJ Backlit FrontPrint PET 175"
      ],
      "applications": [
        "Backlit Films",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 175 mic",
        "Widths/Lengths: 305×30 / 610×30 / 914×30 / 1270×30 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "175 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "305×30 / 610×30 / 914×30 / 1270×30 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-es-bright-white-backlit-190",
      "name": "NS ES Bright White Backlit 190",
      "slug": "polyplex-digiprint-ns-es-bright-white-backlit-190",
      "sku": "PP-PXD-07",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS ES Bright White Backlit 190 (190 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) backlit films: NS ES Bright White Backlit 190, thickness 190 mic, available widths/lengths: 940×50 / 1270×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "940×50",
        "1270×50 m"
      ],
      "substrates": [
        "NS ES Bright White Backlit 190"
      ],
      "applications": [
        "Backlit Films",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 190 mic",
        "Widths/Lengths: 940×50 / 1270×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "190 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "940×50 / 1270×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-uv-latex-backlit-125",
      "name": "NS UV Latex Backlit PET 125",
      "slug": "polyplex-digiprint-ns-uv-latex-backlit-125",
      "sku": "PP-PXD-08",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS UV Latex Backlit PET 125 (140 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) backlit films: NS UV Latex Backlit PET 125, thickness 140 mic, available widths/lengths: 940×50 / 1270×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "940×50",
        "1270×50 m"
      ],
      "substrates": [
        "NS UV Latex Backlit PET 125"
      ],
      "applications": [
        "Backlit Films",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 140 mic",
        "Widths/Lengths: 940×50 / 1270×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "140 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "940×50 / 1270×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-uv-latex-backlit-190",
      "name": "NS UV Latex Backlit PET 190",
      "slug": "polyplex-digiprint-ns-uv-latex-backlit-190",
      "sku": "PP-PXD-09",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Backlit Films",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS UV Latex Backlit PET 190 (190 mic) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) backlit films: NS UV Latex Backlit PET 190, thickness 190 mic, available widths/lengths: 940×50 / 1270×50 / 1524×50 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "940×50",
        "1270×50",
        "1524×50 m"
      ],
      "substrates": [
        "NS UV Latex Backlit PET 190"
      ],
      "applications": [
        "Backlit Films",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 190 mic",
        "Widths/Lengths: 940×50 / 1270×50 / 1524×50 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Backlit Films"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "190 mic"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "940×50 / 1270×50 / 1524×50 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-artistic-matte-canvas-345",
      "name": "NS Artistic Matte Canvas 345 PC",
      "slug": "polyplex-digiprint-ns-artistic-matte-canvas-345",
      "sku": "PP-PXD-10",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Specialty Canvas Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS Artistic Matte Canvas 345 PC (330–360 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) specialty canvas media: NS Artistic Matte Canvas 345 PC, thickness 330–360 gsm, available widths/lengths: 914×30 / 1270×30 / 1524×30 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×30",
        "1270×30",
        "1524×30 m"
      ],
      "substrates": [
        "NS Artistic Matte Canvas 345 PC"
      ],
      "applications": [
        "Specialty Canvas Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 330–360 gsm",
        "Widths/Lengths: 914×30 / 1270×30 / 1524×30 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Specialty Canvas Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "330–360 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×30 / 1270×30 / 1524×30 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-coated-matte-canvas-380",
      "name": "NS Coated Matte Canvas 380 PC",
      "slug": "polyplex-digiprint-ns-coated-matte-canvas-380",
      "sku": "PP-PXD-11",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Specialty Canvas Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS Coated Matte Canvas 380 PC (380 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) specialty canvas media: NS Coated Matte Canvas 380 PC, thickness 380 gsm, available widths/lengths: 610 / 762 / 914 / 1067 / 1118 / 1270 / 1370 / 1524 × 30 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "610",
        "762",
        "914",
        "1067",
        "1118",
        "1270",
        "1370",
        "1524 × 30 m"
      ],
      "substrates": [
        "NS Coated Matte Canvas 380 PC"
      ],
      "applications": [
        "Specialty Canvas Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 380 gsm",
        "Widths/Lengths: 610 / 762 / 914 / 1067 / 1118 / 1270 / 1370 / 1524 × 30 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Specialty Canvas Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "380 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "610 / 762 / 914 / 1067 / 1118 / 1270 / 1370 / 1524 × 30 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-ns-artistic-gloss-canvas-390",
      "name": "NS Artistic Gloss Canvas 390",
      "slug": "polyplex-digiprint-ns-artistic-gloss-canvas-390",
      "sku": "PP-PXD-12",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Specialty Canvas Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NS Artistic Gloss Canvas 390 (390 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) specialty canvas media: NS Artistic Gloss Canvas 390, thickness 390 gsm, available widths/lengths: 914×30 / 1270×30 / 1524×30 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "914×30",
        "1270×30",
        "1524×30 m"
      ],
      "substrates": [
        "NS Artistic Gloss Canvas 390"
      ],
      "applications": [
        "Specialty Canvas Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 390 gsm",
        "Widths/Lengths: 914×30 / 1270×30 / 1524×30 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Specialty Canvas Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "390 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "914×30 / 1270×30 / 1524×30 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-nj-photoart-matte-canvas-400",
      "name": "NJ PhotoArt Matte Canvas 400BW",
      "slug": "polyplex-digiprint-nj-photoart-matte-canvas-400",
      "sku": "PP-PXD-13",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Specialty Canvas Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NJ PhotoArt Matte Canvas 400BW (400 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) specialty canvas media: NJ PhotoArt Matte Canvas 400BW, thickness 400 gsm, available widths/lengths: 305 / 508 / 610 / 762 / 914 / 1067 / 1118 / 1270 / 1524 × 18 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "305",
        "508",
        "610",
        "762",
        "914",
        "1067",
        "1118",
        "1270",
        "1524 × 18 m"
      ],
      "substrates": [
        "NJ PhotoArt Matte Canvas 400BW"
      ],
      "applications": [
        "Specialty Canvas Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 400 gsm",
        "Widths/Lengths: 305 / 508 / 610 / 762 / 914 / 1067 / 1118 / 1270 / 1524 × 18 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Specialty Canvas Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "400 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "305 / 508 / 610 / 762 / 914 / 1067 / 1118 / 1270 / 1524 × 18 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-pxd-nj-imperial-canvas-370",
      "name": "NJ Imperial Canvas 370 PC",
      "slug": "polyplex-digiprint-nj-imperial-canvas-370",
      "sku": "PP-PXD-14",
      "categorySlug": "backlit-laser-inkjet-label-face-films",
      "subCategory": "Specialty Canvas Media",
      "brandSlug": "polyplex-digiprint",
      "shortDescription": "NJ Imperial Canvas 370 PC (370 gsm) — Polyplex DigiPrint (Polyplex + TechNova).",
      "description": "Polyplex DigiPrint (Polyplex Corporation + TechNova) specialty canvas media: NJ Imperial Canvas 370 PC, thickness 370 gsm, available widths/lengths: 305 / 610 / 914 / 1118 / 1270 / 1524 × 18 m.",
      "image": "/images/cat-print-media.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "305",
        "610",
        "914",
        "1118",
        "1270",
        "1524 × 18 m"
      ],
      "substrates": [
        "NJ Imperial Canvas 370 PC"
      ],
      "applications": [
        "Specialty Canvas Media",
        "UV / Latex / Inkjet Wide-Format"
      ],
      "features": [
        "Thickness: 370 gsm",
        "Widths/Lengths: 305 / 610 / 914 / 1118 / 1270 / 1524 × 18 m"
      ],
      "specs": [
        {
          "label": "Sub-category",
          "value": "Specialty Canvas Media"
        },
        {
          "label": "Thickness (gsm / mic)",
          "value": "370 gsm"
        },
        {
          "label": "Width(mm) × Length(m)",
          "value": "305 / 610 / 914 / 1118 / 1270 / 1524 × 18 m"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oth-tesamol-tape",
      "name": "Tesamol Tape",
      "slug": "tesamol-tape",
      "sku": "PP-OTH-TSM",
      "categorySlug": "other",
      "brandSlug": "technova",
      "shortDescription": "Tesamol tape for pressroom and print finishing applications.",
      "description": "Tesamol industrial tape supplied by Paras Products for pressroom and commercial print operations.",
      "image": "/images/cat-pressroom.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Pressroom Use"
      ],
      "applications": [
        "Print Finishing",
        "Pressroom Maintenance"
      ],
      "features": [
        "Standard industrial pressroom roll"
      ],
      "specs": [
        {
          "label": "Category",
          "value": "Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oth-protective-tape",
      "name": "Protective Film Tape",
      "slug": "protective-film-tape",
      "sku": "PP-OTH-PFT",
      "categorySlug": "other",
      "brandSlug": "chemline",
      "shortDescription": "Protective film tape for surface protection during printing and handling.",
      "description": "Protective film tape supplied for safeguarding rollers, plates, and finished print surfaces.",
      "image": "/images/cat-pressroom.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Rollers, Plates & Print Surfaces"
      ],
      "applications": [
        "Surface Protection",
        "Pressroom Safety"
      ],
      "features": [
        "Protective film backing"
      ],
      "specs": [
        {
          "label": "Category",
          "value": "Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oth-inkduct-film",
      "name": "Inkduct Film",
      "slug": "inkduct-film",
      "sku": "PP-OTH-IDF",
      "categorySlug": "other",
      "brandSlug": "technova",
      "shortDescription": "Inkduct fountain liner film for fast ink colour changeovers.",
      "description": "Disposable inkduct film liners helping press operators perform clean, rapid ink duct changeovers with reduced wash-up time.",
      "image": "/images/cat-pressroom.jpg",
      "mrpUnit": "per pack",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Offset Ink Ducts"
      ],
      "applications": [
        "Fast Ink Changeovers",
        "Reduced Wash-Up Time"
      ],
      "features": [
        "Quick ink duct changeover liner"
      ],
      "specs": [
        {
          "label": "Category",
          "value": "Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oth-anand-damping-cloth",
      "name": "Anand Export Plusch Damping Cloth",
      "slug": "anand-export-damping-cloth",
      "sku": "PP-OTH-AED",
      "categorySlug": "other",
      "brandSlug": "technova",
      "shortDescription": "Lint-free, durable Anand Export Plusch damping cloth.",
      "description": "Anand Export damping cloth supplied by Paras Products since its early global partnerships for consistent dampening roller performance.",
      "image": "/images/catalogue/anand-export-damping-cloth.jpg",
      "mrpUnit": "per roll",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Dampening Rollers"
      ],
      "applications": [
        "Offset Press Dampening"
      ],
      "features": [
        "Uniform water retention & release"
      ],
      "specs": [
        {
          "label": "Category",
          "value": "Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T02:43:33.944Z",
      "id": "prod-oth-viskovita-sponge",
      "name": "Sponge — Viskovita Germany Original",
      "slug": "viskovita-germany-original-sponge",
      "sku": "PP-OTH-VSK",
      "categorySlug": "other",
      "brandSlug": "technova",
      "shortDescription": "Genuine Viskovita Germany original viscose pressroom sponge.",
      "description": "Original Viskovita Germany viscose sponge (Spontex) for lint-free plate wiping, dampening, and pressroom cleaning.",
      "image": "/images/catalogue/viskovita-sponge.jpg",
      "mrpUnit": "per piece",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Offset Plates & Pressroom Surfaces"
      ],
      "applications": [
        "Plate Cleaning",
        "Pressroom Wiping"
      ],
      "features": [
        "Original German Viskovita viscose sponge"
      ],
      "specs": [
        {
          "label": "Origin",
          "value": "Germany"
        },
        {
          "label": "Brand",
          "value": "Viskovita (Spontex)"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-bhadra",
      "name": "TK Bhadra — Sheetfed Offset Ink",
      "slug": "toyo-tk-bhadra-sheetfed-ink",
      "sku": "PP-TI-BHADRA",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Maplitho / Paper Board Grade D sheetfed offset ink (5 kg pack).",
      "description": "artience Toyo King TK Bhadra conventional sheetfed offset ink — Maplitho / Paper Board Grade D ink (5 kg). Manufactured in compliance with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3 standards.",
      "image": "/images/catalogue/toyo-bhadra-s-black.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "5 kg"
      ],
      "substrates": [
        "Maplitho",
        "Paper Board"
      ],
      "applications": [
        "Sheetfed Offset",
        "Paper Board Printing"
      ],
      "features": [
        "Grade D ink for Maplitho / Paper Board",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Maplitho / Paper Board — Grade D"
        },
        {
          "label": "Packaging",
          "value": "5 kg"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-gt-plus",
      "name": "TK GT PL-US — Sheetfed Offset Ink",
      "slug": "toyo-tk-gt-pl-us-sheetfed-ink",
      "sku": "PP-TI-GTPLUS",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Maplitho / Paper Board Grade C sheetfed offset ink (2 kg pack).",
      "description": "artience Toyo King TK GT PL-US conventional sheetfed offset ink — Maplitho / Paper Board Grade C ink (2 kg). Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-gt-plus-magenta.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg"
      ],
      "substrates": [
        "Maplitho",
        "Paper Board"
      ],
      "applications": [
        "Sheetfed Offset",
        "Carton Board Printing"
      ],
      "features": [
        "Grade C ink for Maplitho / Paper Board",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Maplitho / Paper Board — Grade C"
        },
        {
          "label": "Packaging",
          "value": "2 kg"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-in-tense",
      "name": "TK IN-TENSE — Sheetfed Offset Ink",
      "slug": "toyo-tk-in-tense-sheetfed-ink",
      "sku": "PP-TI-INTENSE",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Art Paper Grade B sheetfed offset ink (2 kg pack).",
      "description": "artience Toyo King TK IN-TENSE conventional sheetfed offset ink — Art Paper Grade B ink (2 kg). Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-intense-cyan.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg"
      ],
      "substrates": [
        "Art Paper",
        "Coated Stock"
      ],
      "applications": [
        "Sheetfed Commercial Printing"
      ],
      "features": [
        "Grade B ink for Art Paper",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Art Paper — Grade B"
        },
        {
          "label": "Packaging",
          "value": "2 kg"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-hy-pack",
      "name": "TK HY PA-CK — Sheetfed Offset Ink",
      "slug": "toyo-tk-hy-pa-ck-sheetfed-ink",
      "sku": "PP-TI-HYPACK",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Art Paper Grade B sheetfed offset ink (2 kg pack).",
      "description": "artience Toyo King TK HY PA-CK conventional sheetfed offset ink — Art Paper Grade B ink (2 kg). Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-hy-pack-cyan.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg"
      ],
      "substrates": [
        "Art Paper",
        "Packaging Board"
      ],
      "applications": [
        "Sheetfed Offset",
        "Packaging Printing"
      ],
      "features": [
        "Grade B ink for Art Paper",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Art Paper — Grade B"
        },
        {
          "label": "Packaging",
          "value": "2 kg"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-leoman",
      "name": "TK Leoman — Premium Sheetfed Offset Ink",
      "slug": "toyo-tk-leoman-sheetfed-ink",
      "sku": "PP-TI-LEOMAN",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Premium Art Paper Grade A sheetfed offset ink (1 kg pack).",
      "description": "artience Toyo King TK Leoman conventional sheetfed offset ink — Premium Art Paper Grade A ink. Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-leoman-black.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "1 kg",
        "2 kg"
      ],
      "substrates": [
        "Premium Art Paper",
        "Art Card"
      ],
      "applications": [
        "High-End Commercial Printing",
        "Catalogues & Books"
      ],
      "features": [
        "Grade A ink for Premium Art Paper",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Premium Art Paper — Grade A"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-jpn",
      "name": "TK JPN — Premium Sheetfed Offset Ink",
      "slug": "toyo-tk-jpn-sheetfed-ink",
      "sku": "PP-TI-JPN",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Premium Art Paper Grade A sheetfed offset ink.",
      "description": "artience Toyo King TK JPN conventional sheetfed offset ink — Premium Art Paper Grade A ink. Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-jpn-yellow.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Premium Art Paper"
      ],
      "applications": [
        "Premium Sheetfed Offset"
      ],
      "features": [
        "Grade A ink for Premium Art Paper",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Premium Art Paper — Grade A"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-nxt",
      "name": "TK NXT — Premium Sheetfed Offset Ink",
      "slug": "toyo-tk-nxt-sheetfed-ink",
      "sku": "PP-TI-NXT",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Premium Art Paper Grade A sheetfed offset ink.",
      "description": "artience Toyo King TK NXT conventional sheetfed offset ink — Premium Art Paper Grade A ink. Compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3.",
      "image": "/images/catalogue/toyo-intense-cyan.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Premium Art Paper"
      ],
      "applications": [
        "Premium Sheetfed Offset"
      ],
      "features": [
        "Grade A ink for Premium Art Paper",
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Grade",
          "value": "Premium Art Paper — Grade A"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-radiant",
      "name": "TK RA-DIANT — Toy-Safe Offset Ink",
      "slug": "toyo-tk-ra-diant-offset-ink",
      "sku": "PP-TI-RADIANT",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Heavy-metal migration compliant sheetfed ink formulated for toys (EN 71-3).",
      "description": "artience Toyo King TK RA-DIANT formulated specifically for toys and heavy-metal migration compliance under EN 71-3, ROHS, SVHC Free, IS 15495:2020, and ISO 2846-1.",
      "image": "/images/catalogue/toyo-spot-colour-shelf.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Toy Packaging",
        "Board & Art Paper"
      ],
      "applications": [
        "Toys & Heavy-Metal Migration Sensitive Packaging"
      ],
      "features": [
        "For toys — heavy-metal migration compliant",
        "EN 71-3, ROHS, SVHC Free, IS 15495:2020, ISO 2846-1"
      ],
      "specs": [
        {
          "label": "Application",
          "value": "For Toys — Heavy Metal Migration"
        },
        {
          "label": "Standards",
          "value": "EN 71-3, ROHS, SVHC Free, IS 15495:2020, ISO 2846-1"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-tk-mx-hue",
      "name": "TK MX HUE — MAX Offset Ink",
      "slug": "toyo-tk-mx-hue-max-offset-ink",
      "sku": "PP-TI-MXHUE",
      "categorySlug": "inks-and-varnish",
      "subCategory": "Conventional Inks",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "High-strength conventional offset ink compliant with IS 15495:2020, ISO 2846-1 & EN 71-3.",
      "description": "artience Toyo King TK MX HUE – MAX OFFSET conventional offset ink compliant with ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, and EN 71-3 test standards.",
      "image": "/images/catalogue/toyo-spot-colour-shelf.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "On request"
      ],
      "substrates": [
        "Art Paper",
        "Carton Board"
      ],
      "applications": [
        "Commercial Offset",
        "Packaging"
      ],
      "features": [
        "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
      ],
      "specs": [
        {
          "label": "Series",
          "value": "TK MX HUE – MAX OFFSET"
        },
        {
          "label": "Standards",
          "value": "ROHS, SVHC Free, IS 15495:2020, ISO 2846-1, EN 71-3"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-uv-duct-matt",
      "name": "UV Duct Matt Varnish",
      "slug": "toyo-uv-duct-matt-varnish",
      "sku": "PP-TI-UVDM",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Duct-application UV matt varnish (BC/BGA/ESPLUS/WTW/Other, 2 kg pack).",
      "description": "artience Toyo Ink UV Duct Matt varnish for duct application across BC / BGA / ESPLUS / WTW / Other grades (2 kg pack).",
      "image": "/images/catalogue/toyo-uv-111-gloss-texture.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg"
      ],
      "substrates": [
        "Coated Paper & Carton Board"
      ],
      "applications": [
        "Duct UV Matt Coating"
      ],
      "features": [
        "Grades: BC / BGA / ESPLUS / WTW / Other"
      ],
      "specs": [
        {
          "label": "Application",
          "value": "DUCT"
        },
        {
          "label": "Grades",
          "value": "BC / BGA / ESPLUS / WTW / Other"
        },
        {
          "label": "Packaging",
          "value": "2 kg"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-uv-texture-gloss",
      "name": "UV Texture Gloss Coating & Varnish",
      "slug": "toyo-uv-texture-gloss",
      "sku": "PP-TI-UVTG",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV texture gloss for Coater (GT/BPF/WTW, 20 kg) & Duct (BG/Other, 2 kg).",
      "description": "artience Toyo Ink UV Texture Gloss — available for Coater application (GT / BPF / WTW / Other, 20 kg) and Duct application (BG / Other, 2 kg).",
      "image": "/images/catalogue/toyo-uv-111-gloss-texture.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg (Duct)",
        "20 kg (Coater)"
      ],
      "substrates": [
        "Coated Paper & Carton Board"
      ],
      "applications": [
        "Coater UV Texture Gloss",
        "Duct UV Texture Gloss"
      ],
      "features": [
        "Coater: GT/BPF/WTW/Other (20 kg)",
        "Duct: BG/Other (2 kg)"
      ],
      "specs": [
        {
          "label": "Coater Grade (20 kg)",
          "value": "GT / BPF / WTW / Other"
        },
        {
          "label": "Duct Grade (2 kg)",
          "value": "BG / Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-uv-gloss",
      "name": "UV Gloss Coating & Varnish",
      "slug": "toyo-uv-gloss-coating-varnish",
      "sku": "PP-TI-UVGL",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "UV Gloss for Coater (GC/UV/RC Varnish, 20 kg) & Duct (Gloss OP Varnish, 2 kg).",
      "description": "artience Toyo Ink UV Gloss — available for Coater (GC IN / UV / RC Varnish / Other, 20 kg) and Duct (Gloss OP Varnish / Other, 2 kg).",
      "image": "/images/catalogue/toyo-uv-111-gloss-texture.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg (Duct)",
        "20 kg (Coater)"
      ],
      "substrates": [
        "Coated Paper & Carton Board"
      ],
      "applications": [
        "Coater UV Gloss",
        "Duct Gloss OP Varnish"
      ],
      "features": [
        "Coater: GC IN/UV/RC Varnish (20 kg)",
        "Duct: Gloss OP Varnish (2 kg)"
      ],
      "specs": [
        {
          "label": "Coater Grade (20 kg)",
          "value": "GC IN / UV / RC Varnish / Other"
        },
        {
          "label": "Duct Grade (2 kg)",
          "value": "Gloss OP Varnish / Other"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": false,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-uv-matt-feel",
      "name": "UV Matt Feel Coating & Varnish",
      "slug": "toyo-uv-matt-feel",
      "sku": "PP-TI-UVMF",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "Coater Feel (Flexo Matt, 20 kg) & Duct Feel (ES Plus, 2 kg).",
      "description": "artience Toyo Ink UV Matt Feel — tactile soft-matt feel available for Coater Feel (Flexo Matt, 20 kg) and Duct Feel (ES Plus, 2 kg).",
      "image": "/images/catalogue/toyo-uv-111-gloss-texture.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "2 kg (Duct Feel)",
        "20 kg (Coater Feel)"
      ],
      "substrates": [
        "Luxury Cartons & Art Card"
      ],
      "applications": [
        "Coater Matt Feel",
        "Duct Matt Feel"
      ],
      "features": [
        "Coater Feel: Flexo Matt (20 kg)",
        "Duct Feel: ES Plus (2 kg)"
      ],
      "specs": [
        {
          "label": "Coater Feel (20 kg)",
          "value": "Flexo Matt"
        },
        {
          "label": "Duct Feel (2 kg)",
          "value": "ES Plus"
        }
      ]
    },
    {
      "indicativeMrp": null,
      "showMrp": false,
      "mrpNote": "Get quotation for availability, pack quantities, and bulk B2B supply.",
      "leadTime": "Confirm availability on enquiry",
      "featured": true,
      "inStock": true,
      "updatedAt": "2026-12-31T17:17:39.158Z",
      "id": "prod-toyo-instacure-111",
      "name": "Instacure 111 UV Ink (C/M/Y/K)",
      "slug": "toyo-instacure-111-uv-ink",
      "sku": "PP-TI-IC111",
      "categorySlug": "inks-and-varnish",
      "subCategory": "UV Inks & Coatings",
      "brandSlug": "artience-toyo-ink",
      "shortDescription": "FLASH DRY Instacure 111 UV CMYK ink — also available for duct-to-duct transfer.",
      "description": "artience Toyo Ink FLASH DRY Instacure 111 UV Ink (C/M/Y/K). Also available for duct-to-duct transfer applications.",
      "image": "/images/catalogue/toyo-instacure-111-black.jpg",
      "mrpUnit": "per kg",
      "packSizes": [
        "1 kg",
        "2 kg"
      ],
      "substrates": [
        "Non-Absorbent Board",
        "Synthetic Films",
        "Coated Stock"
      ],
      "applications": [
        "UV Offset Printing",
        "Duct-to-Duct Transfer"
      ],
      "features": [
        "Available in C/M/Y/K",
        "Duct-to-duct transfer compatible"
      ],
      "specs": [
        {
          "label": "Colours",
          "value": "C / M / Y / K"
        },
        {
          "label": "Transfer",
          "value": "Available for duct-to-duct transfer also"
        }
      ]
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
    "foundedYear": 1998,
    "yearsExperienceLabel": "29",
    "email": "parasproducts@parasproduct.com",
    "phoneDisplay": "+91 93008 82151",
    "phoneRaw": "+919300882151",
    "whatsappNumber": "917587653077",
    "addressLine1": "Industrial Printing Materials Hub",
    "addressLine2": "Authorised Distribution & Ink Matching Centre",
    "cityStatePin": "India",
    "businessHours": "Mon – Sat: 10:30 AM – 8:30 PM IST",
    "gstNote": "All prices exclude GST. Final B2B pricing is confirmed via formal quotation based on order volume.",
    "stats": [
      {
        "value": "29",
        "label": "Years Experience (Since 1998)"
      },
      {
        "value": "11",
        "label": "Product Categories"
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
        "year": "1998",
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
