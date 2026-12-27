# Paras Products — SEO, GEO, AEO, Bing/IndexNow & Off-Page Playbook

Built using the technical, schema, GEO, agentic, Bing, and backlink checklists from `claude-seo` v3.0.1.

> **Honest scope note:** Codebase changes cover **100% of on-page, technical, structured-data, browser/PWA, crawler, IndexNow, and `llms.txt` foundations**. External backlinks, search-console verifications, Google Business Profile, Bing Webmaster registration, and third-party brand mentions require account ownership outside this repo. Per Google's official AI Optimization Guide (updated 2026-07-10), `llms.txt` is **ignored by Google Search** (provided for non-Google AI tools and agents), and optimizing for AI Overviews / AI Mode is fundamentally good SEO with verifiable, first-hand facts.

---

## 1. Environment Variables to Set on Production (Vercel)

Add these in Vercel → Project Settings → Environment Variables, then redeploy:

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your live HTTPS canonical domain (e.g. `https://parasproduct.com`) — **no trailing slash** | **Yes** |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console HTML meta verification token | Recommended |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` verification token | Recommended |
| `YANDEX_SITE_VERIFICATION` | Yandex Webmaster verification token | Optional |
| `INDEXNOW_KEY` | 32-char hex/alphanumeric key served automatically at `/indexnow-key.txt` | Recommended |
| `NEXT_PUBLIC_SAME_AS` | Comma-separated verified `https://` profile URLs (LinkedIn, YouTube, Instagram, Google Maps/GBP, IndiaMART) emitted automatically into `Organization.sameAs` JSON-LD | Recommended |

Never commit secrets to git.

---

## 2. Search Engine & AI Discovery Endpoints (Already Live in Code)

| Endpoint | Purpose |
|---|---|
| `/sitemap.xml` | Dynamic XML sitemap of canonical routes, product pages, real `updatedAt` timestamps, and `<image:image>` entries |
| `/robots.txt` | RFC 9309 crawler rules separating classic search (`Googlebot`, `Bingbot`, `Applebot`, `DuckDuckBot`, `YandexBot`, `Baiduspider`), AI search (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`), user agents (`ChatGPT-User`, `Claude-User`, `Perplexity-User`), and AI training (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `cohere-ai`). Admin/API routes stay disallowed and JWT-protected. |
| `/manifest.webmanifest` | Cross-browser web app manifest (Chrome, Edge, Firefox, Safari, Android, iOS) |
| `/llms.txt` | Live concise Markdown map of products, divisions, authorised brands, Ink Kitchen, and contacts (for non-Google AI tools) |
| `/llms-full.txt` | Live full technical specification reference pulled from Neon Postgres |
| `/indexnow-key.txt` | Serves `INDEXNOW_KEY` when configured |
| `POST /api/admin/indexnow` | JWT-protected admin endpoint that pings `api.indexnow.org` (Bing, Microsoft Copilot, Yandex, Naver, Seznam.cz, Yep) with all live public URLs |

---

## 3. Search Console & Indexing Submission Checklist

1. **Google Search Console**
   - Verify domain property (`TXT` DNS record or `GOOGLE_SITE_VERIFICATION`).
   - Submit `https://<domain>/sitemap.xml`.
   - Confirm **Search generative AI** control is set to **Include** (default).
   - Inspect `/` and 2–3 `/products/[slug]` URLs using URL Inspection and verify `Product`, `Offer`, `Organization`, and `BreadcrumbList` rich results.
2. **Bing Webmaster Tools (feeds Microsoft Copilot citations)**
   - Import directly from Google Search Console or verify with `BING_SITE_VERIFICATION`.
   - Submit `https://<domain>/sitemap.xml`.
   - Set `INDEXNOW_KEY` in Vercel, redeploy, verify `https://<domain>/indexnow-key.txt` returns the exact key, then trigger `POST /api/admin/indexnow` (authenticated with your admin JWT) after every catalogue update.
3. **Browser & Core Web Vitals Verification**
   - Check PageSpeed Insights (Mobile & Desktop): target LCP `<= 2.5s`, INP `<= 200ms`, CLS `<= 0.1`.
   - Verify HTTPS redirects (`http://` → `https://` and `www` ↔ apex single-hop 301).
   - Confirm security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) via `securityheaders.com` or DevTools.

---

## 4. Off-Page SEO, Backlinks & Entity Consistency Plan

Code cannot manufacture third-party backlinks or citations. Prioritize these high-relevance, white-hat sources for an Indian B2B printing inks & industrial materials distributor:

### Tier 1 — High-Trust Authorised Partner & Trade Links (Highest Priority)
- Request distributor listing backlinks pointing to your canonical domain from authorised partner websites: **artience Toyo Ink India**, **TechNova Imaging**, **Polyplex DigiPrint**, **DIC India**, **Flint Group**, and **Chemline Solutions**.
- Join and request member directory profiles with canonical links from printing/packaging trade bodies: **AIFMP**, **IPAMA**, **PrintPack India** exhibitor directory, and regional master printers associations.

### Tier 2 — Core Local & B2B Industrial Citations (Exact NAP Consistency)
Keep **Name, Address, Phone, Email, and Founding Year (`1996`)** identical across every profile:
- **Google Business Profile (GBP)** — primary category: *Printing Equipment Supplier* / *Ink Manufacturer & Wholesaler*; add photos of Ink Kitchen, ink tins, pressroom supplies, and weekly posts linking to `/products` and `/ink-kitchen`.
- **Bing Places for Business** — sync from GBP so Bing Maps & Copilot ground local queries.
- **IndiaMART**, **TradeIndia**, **ExportersIndia**, **Justdial**, and **Sulekha B2B** — link product listings back to matching `/products/[slug]` pages.

### Tier 3 — Brand Mentions Correlated with AI Citations (`claude-seo` GEO Study)
- **LinkedIn Company Page:** publish technical drawdown notes, colour-matching case studies (ΔE `< 1.0`), and trade-fair updates.
- **YouTube Channel:** upload short 60–90s Ink Kitchen spectrophotometer drawdown demos, substrate testing clips, and exhibition walkthroughs linking back to `/ink-kitchen` and TDS PDFs.
- **Wikidata / Industry Press:** submit coverage to Indian print trade magazines (*PrintWeek India*, *Packaging South Asia*, *Indian Printer and Publisher*) when hosting workshops or exhibiting at PrintPack.
- Once profiles go live, add their exact `https://` URLs to `NEXT_PUBLIC_SAME_AS` so `Organization.sameAs` updates automatically.

---

## 5. AI Search Grounding Queries & 30-Day Recheck Tracker

Test these queries monthly in Google (AI Overviews / AI Mode), ChatGPT Search, Perplexity, and Bing Copilot after production indexing:

| # | Query Type | Query |
|---|---|---|
| 1 | Brand | `Paras Products printing inks India` |
| 2 | Brand + Service | `Paras Products Ink Kitchen Pantone matching` |
| 3 | Commercial | `authorised Toyo Ink offset ink distributor India` |
| 4 | Commercial | `toluene-free flexo gravure liquid ink supplier B2B India` |
| 5 | Use-case | `custom Pantone spot ink matching delta E under 1.0 India` |
| 6 | Product | `LED-UV curable printing inks supplier with TDS India` |

Log per check: `Date`, `Platform`, `Appeared (Y/N)`, `Domain Cited (Y/N)`, `Sources Cited`, and `Factual Errors`. Update product specs, pricing notes, or event dates when facts change (never fake timestamps).

---

## 6. Off-Page Entity Audit Template

| Platform | URL | Links to Canonical Site | Exact NAP Match | Notes |
|---|---|---|---|---|
| Google Business Profile | TO CONFIRM | TO CONFIRM | TO CONFIRM | Add exact office & Ink Kitchen address |
| Bing Places | TO CONFIRM | TO CONFIRM | TO CONFIRM | Import from GBP |
| LinkedIn | TO CONFIRM | TO CONFIRM | TO CONFIRM | Add to `NEXT_PUBLIC_SAME_AS` |
| YouTube | TO CONFIRM | TO CONFIRM | TO CONFIRM | Add to `NEXT_PUBLIC_SAME_AS` |
| IndiaMART | TO CONFIRM | TO CONFIRM | TO CONFIRM | Match SKUs & indicative MRPs |
| TradeIndia | TO CONFIRM | TO CONFIRM | TO CONFIRM | Match SKUs & indicative MRPs |
| PrintPack / AIFMP / IPAMA | TO CONFIRM | TO CONFIRM | TO CONFIRM | Trade authority backlinks |
