# KHADANE™ — Production Website

The customer-facing trade brand of **Dhakar Stone Impex**, the export operation of the **Dhakar Stones Group** within **Mohan Lal & Sons**.

Built on Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS.

---

## QUICK START

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# → opens at http://localhost:3000

# 3. Production build
npm run build
npm run start
```

Requires Node.js ≥ 18.17.0.

---

## WHAT'S BUILT

### 48 pages total

| Pages | Count | Notes |
|---|---|---|
| Static brand pages | 12 | home, about, group, quarry, yard, desk, collection, formats, gallery, field-notes, privacy, terms |
| Variety detail pages | 21 | `/collection/[variety]` — generated from `lib/varieties.ts` |
| Format detail pages | 14 | `/formats/[format]` — generated from `lib/formats.ts` |
| Plus | 2 | not-found, sitemap |

### 11 components

| Component | Purpose |
|---|---|
| `Navigation.tsx` | Top nav, scroll blur, mobile drawer |
| `Footer.tsx` | 4-column footer with MLS cross-link |
| `StickyCTA.tsx` | WhatsApp + Desk floating buttons |
| `Wordmark.tsx` | KHADANE™ wordmark, uses transparent variants |
| `MLSMark.tsx` | MLS mark/lockup, uses transparent variants |
| `BrandWhisper.tsx` | Closing signature lines |
| `HeroWordRise.tsx` | Cinematic word-by-word reveal animation |
| `RevealOnScroll.tsx` | IntersectionObserver scroll reveal |
| `Marquee.tsx` | Variety code running belt |
| `PlaceholderImage.tsx` | Photo placeholder with swap instructions |
| `EnquiryForm.tsx` | Desk enquiry form with KHD-ENQ ref generation |
| `Gallery.tsx` | Filterable gallery — blended layout (cinematic + mosaic + masonry) with lightbox |

---

## BRAND ASSET RULE — ALWAYS USE TRANSPARENT VARIANTS

The site is locked to use **only transparent SVG variants** of all wordmarks and marks. This ensures uniform rendering across light backgrounds, dark backgrounds, and photo overlays.

### KHADANE™ wordmark

| Use on | File path |
|---|---|
| Light backgrounds | `/public/brand/khadane/KHADANE_04_transparent_on_light.svg` |
| Dark backgrounds | `/public/brand/khadane/KHADANE_05_transparent_on_dark.svg` |

### MLS Four Pillars mark

| Use on | File path |
|---|---|
| Light backgrounds | `/public/brand/mls/MLS_mark_05_transparent_on_light.svg` |
| Dark backgrounds | `/public/brand/mls/MLS_mark_04_transparent_on_dark.svg` |

### MLS lockup (mark + wordmark + EST line)

| Use on | File path |
|---|---|
| Light backgrounds | `/public/brand/mls/MLS_lockup_05_transparent_on_light.svg` |
| Dark backgrounds | `/public/brand/mls/MLS_lockup_04_transparent_on_dark.svg` |

All paths are exposed via `lib/site.ts → ASSETS.khadane.onLight/onDark` and `ASSETS.mls.mark.onLight/onDark`, `ASSETS.mls.lockup.onLight/onDark`.

**Never use the opaque variants** (`_01_stone_linen`, `_02_obsidian_dark`, `_06_tobacco`, etc.) on the site. Those are reserved for print and social-media exports.

### Verification page

Open `/brand/transparency-test.html` to visually confirm all eight transparent variants render correctly on every background tone.

---

## BRAND PALETTE — v2.0 LOCKED

Two distinct palettes. Do not mix.

### KHADANE™ — 5 colours (site-wide)

| Token | Hex | Tailwind class |
|---|---|---|
| Obsidian | `#111111` | `text-obsidian` / `bg-obsidian` |
| Stone Linen | `#E8E3D7` | `bg-stone-linen` |
| Tobacco | `#3D2B1A` | `bg-tobacco` |
| Quarry Gold | `#B8962E` | `text-quarry-gold` / `bg-quarry-gold` |
| Warm White | `#F0EDE6` | `bg-warm-white` |

### MLS — 8 colours (parent-house surfaces only)

Used only for the MLS brand surfaces on `/group` and footer cross-links.

| Token | Hex |
|---|---|
| MLS Sandstone Cream | `#EEEBE0` |
| MLS Tobacco | `#4A3520` |
| MLS Slate Grey | `#999690` |
| MLS Deep Brown | `#1A1410` |
| MLS Bracket Gold | `#C8A84B` |
| MLS Rust Earth | `#7A5038` |
| MLS Buff Sand | `#C8B48A` |
| Quarry Gold | `#B8962E` (shared with KHADANE™) |

---

## TYPOGRAPHY

Three families. Locked.

| Family | Use | Tailwind |
|---|---|---|
| **Cormorant Garamond** | Display headings, italic taglines, brand voice | `font-display` |
| **Montserrat** | Body text, UI, navigation, labels | `font-sans` |
| **JetBrains Mono** | Codes (#KHD-001 etc.), monospace labels | `font-mono` |

Hindi (`खदान`) uses the Devanagari script. Where the user's system has Kohinoor Devanagari it will render in that face; otherwise the browser falls back to its default Devanagari serif. Both are acceptable.

---

## DATA MODEL

All catalogue data lives in two TypeScript files. These are the **single source of truth** — every variety and format page reads from these.

### `lib/varieties.ts`

21 varieties — 12 owned, 9 allied. Each has:
- `code` (#KHD-001 to #KHD-021)
- `slug` (URL slug)
- `name`, `nameHindi`
- `tier` (owned | allied)
- `district`, `formation`, `tradeNames`
- `oneLine` (hero descriptor)
- `inHandHeadline` (Section A headline)
- `formatScope`, `formatExceptions`
- `placeholderClass` (CSS placeholder variant)
- Optional: `alternateNames`, `alliedRelationship`

### `lib/formats.ts`

14 formats — `#KHF-001` to `#KHF-014`. Each has:
- `code`, `slug`, `name`
- `oneLine`, `formatHeadline`, `description`
- `varietyAvailability` (count)
- `exceptions` (variety codes excluded)
- `primaryUse`
- Optional: `bsEN` (standard reference)
- `placeholderClass`

### `lib/site.ts`

Site-wide config: contact info, URLs, brand strings, asset paths, nav items.

---

## ADDING A NEW VARIETY

1. Open `lib/varieties.ts`
2. Add a new object to the `VARIETIES` array following the existing shape
3. Use the next available code (`#KHD-022`, etc.) and rank
4. The site automatically generates the page at `/collection/[new-slug]`

No template editing required.

---

## ADDING A NEW FORMAT

1. Open `lib/formats.ts`
2. Add a new object to the `FORMATS` array
3. Use the next available code (`#KHF-015`, etc.) and rank
4. The site automatically generates the page at `/formats/[new-slug]`

---

## ADDING A NEW GALLERY ITEM

1. Open `lib/gallery.ts`
2. Add a new object to the `GALLERY_ITEMS` array following the existing shape
3. Use the next available ID (`GAL-033`, etc.)
4. Choose a category: `stone` · `quarry` · `yard` · `installation` · `belt-film`
5. Choose a `layoutHint`: `hero` (wide), `wide` (16:10), `tall` (3:5), `square`, `standard` (4:5)
6. Choose a `placeholderVariant`: `stone-grey`, `stone-warm`, `stone-red`, `stone-green`, `stone`, `quarry`, `yard`, `belt`, `portrait`
7. Add a `swapPath` for where the real photo will live (e.g. `/img/gallery/stone/new-photo.jpg`)
8. The site automatically updates the gallery and category counts

The gallery layout intelligently positions items:
- **First item in filter** → cinematic full-bleed hero
- **Items 2–4** → editorial mosaic (1 tall + 2 stacked)
- **Items 5+** → masonry grid with varied heights

---

## PHOTO BRIEF — WHAT TO REPLACE

All photography is currently rendered as **placeholder swatches** with photo brief overlays describing what should be there. Each placeholder includes a `swapPath` indicating where the real photo should go.

### Inventory of required photos

| Bucket | Count | Notes |
|---|---|---|
| Hero / brand photos | ~26 | `/img/hero-*.jpg`, `/img/quarry/*.jpg`, `/img/yard/*.jpg`, `/img/about/*.jpg` |
| Variety photos | ~84 (4 each × 21) | `/img/varieties/{slug}-hero.jpg` (minimum 1 per variety) |
| Format photos | ~14 | `/img/formats/{slug}-hero.jpg` (minimum 1 per format) |
| **Total minimum** | **~50 images** | |
| **Full editorial set** | **~150 images** | Multiple angles per variety, in-situ + studio |

### Photo specs

- Hero/landscape: 2400 × 1600px, ≤ 500kb JPEG, mid-tone documentary
- Variety hero: 1200 × 1500px (portrait), ≤ 400kb JPEG, neutral background
- Format hero: 1600 × 1200px (landscape), ≤ 500kb JPEG, in-situ preferred

### How to swap

1. Drop photos into `public/img/...` following the `swapPath` paths shown in placeholders
2. In the relevant page component, replace `<PlaceholderImage ... />` with `<Image src="/img/..." width={...} height={...} alt="..." />`
3. That's it. The layout and styling are already in place.

---

## DEPLOYMENT NOTES

This site is built for **Vercel** by default but works on any Node-capable host.

### Vercel

1. Push to a Git repo
2. Connect repo in Vercel dashboard
3. Vercel auto-detects Next.js — no configuration needed
4. Set custom domain `khadane.com` (and optionally `www.khadane.com`) in Vercel project settings

### Other hosts

- Run `npm run build` to produce a `.next` folder
- Host on any Node 18+ environment with `npm run start`
- For static export: add `output: 'export'` to `next.config.js` (note: this disables dynamic routes — you'd lose the variety/format auto-generation)

### Environment variables

None required for the site to render. When connecting the enquiry form to a real email backend (Resend, SendGrid, etc.), set:
```
RESEND_API_KEY=...
ENQUIRY_RECIPIENT=exports@khadane.com
```
And update `components/EnquiryForm.tsx` to POST to a new `/api/enquiry` route.

---

## SEO & METADATA

- **Title template:** `{page} · KHADANE™`
- **OG image:** `/og-image.jpg` (currently a placeholder — please add a 1200×630 brand image)
- **Sitemap:** auto-generated at `/sitemap.xml` (covers all 46 URLs)
- **Robots:** generated at `/robots.txt`
- **Description, keywords, OpenGraph, Twitter cards:** all set in `app/layout.tsx`

---

## ACCESSIBILITY

- Semantic HTML throughout (h1 → h2 → h3, nav, main, footer, article)
- All interactive elements keyboard navigable
- Focus visible: 2px Quarry Gold outline on focus
- ARIA labels on icon-only buttons (WhatsApp, mobile menu)
- Image alt text descriptive (replace placeholder alts when adding real photos)
- Justified text uses CSS hyphens for readability
- Reduced-motion support — animations honor `prefers-reduced-motion` via Tailwind defaults

---

## KNOWN PENDING ITEMS

These are intentional placeholders that need real assets / decisions before going live:

1. **Photography** — currently all placeholders with swap instructions
2. **OG image** — `/public/og-image.jpg` needs to be designed (1200 × 630px)
3. **Apple touch icon** — `/public/apple-touch-icon.png` not yet created
4. **Form backend** — enquiry form generates a reference number client-side but doesn't actually send. Wire to email/database when ready.
5. **Field Notes articles** — index page shows 6 article cards; actual article pages not yet built (they say "Coming soon →")
6. **Field Notes subscribe** — mailto link only; replace with real subscription system when ready

---

## VOICE & WRITING RULES (LOCKED)

Do not modify outbound copy without checking these. These reflect what was agreed across multiple sessions:

- **No "third generation" / generational / legacy framing** — operational facts only
- **No certifications claimed** until ETI / CE / ISO are actually in place
- **No pricing, FOB/CIF/FOR, MOQ, container types** disclosed publicly — "Quotes within one business day" / "On enquiry"
- **District-level naming only** — no village names
- **BS EN standards** — say "aligns with" not "certified to"
- **No em-dashes** in casual outbound (WhatsApp, etc.) — site content uses them sparingly for editorial rhythm
- **MONOLITH India** is retired — never reference
- **Bijolia / Bhilwara District / Rajasthan / India** for origin
- **Mundra** is the named port (port-of-loading visible, terms private)

---

## FILE TREE

```
khadane-website/
├── app/
│   ├── about/page.tsx
│   ├── collection/
│   │   ├── [variety]/page.tsx   ← generates 21 variety pages
│   │   └── page.tsx
│   ├── desk/page.tsx
│   ├── field-notes/page.tsx
│   ├── formats/
│   │   ├── [format]/page.tsx    ← generates 14 format pages
│   │   └── page.tsx
│   ├── gallery/page.tsx         ← filterable gallery
│   ├── globals.css
│   ├── group/page.tsx
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx                 ← homepage
│   ├── privacy/page.tsx
│   ├── quarry/page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   ├── terms/page.tsx
│   └── yard/page.tsx
├── components/
│   ├── BrandWhisper.tsx
│   ├── EnquiryForm.tsx
│   ├── Footer.tsx
│   ├── Gallery.tsx              ← filterable gallery with lightbox
│   ├── HeroWordRise.tsx
│   ├── MLSMark.tsx
│   ├── Marquee.tsx
│   ├── Navigation.tsx
│   ├── PlaceholderImage.tsx
│   ├── RevealOnScroll.tsx
│   ├── StickyCTA.tsx
│   └── Wordmark.tsx
├── lib/
│   ├── formats.ts               ← 14 formats data
│   ├── gallery.ts               ← 32 gallery items data
│   ├── site.ts                  ← site config
│   └── varieties.ts             ← 21 varieties data
├── public/
│   ├── brand/
│   │   ├── khadane/             ← 7 KHADANE™ wordmark SVG variants
│   │   ├── mls/                 ← 8 MLS mark/lockup SVG variants (opaque + transparent)
│   │   ├── fonts/               ← Subset fonts (used in SVG exports, not site fonts)
│   │   └── transparency-test.html
│   ├── favicon.svg
│   └── img/                     ← placeholder for production photos
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── tsconfig.json
```

---

## CONTACT (FOR ANKIT)

If anything in this codebase is unclear, or if Rahul wants a structural change:

- **Email:** exports@khadane.com
- **Architect ref:** This build was completed in May 2026 following the v2.0 brand lock from April 2026.

The data layer (`lib/varieties.ts`, `lib/formats.ts`, `lib/site.ts`) is the most important file in the codebase — most page edits should happen there, not in the page components.

---

🔱 _Quarried with pride in Bijolia, Rajasthan._
