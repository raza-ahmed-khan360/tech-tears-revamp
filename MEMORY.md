# Project Memory — Tech Tears Ltd. Website Revamp

> Last updated: 2026-12-22
> Purpose: Persistent single-source context for all decisions, design rules, architecture, deployments, and next steps completed so far.

---

## 1. Project Identity & Live Links

| Key | Value |
| :--- | :--- |
| **Brand** | Tech Tears Ltd. (Authorized IT Hardware & Enterprise Solutions — Accra, Ghana) |
| **Live Production URL** | https://tech-tears-revamp.vercel.app (verified HTTP `200`, publicly accessible) |
| **GitHub Repository** | https://github.com/raza-ahmed-khan360/tech-tears-revamp (Public, branch `main`) |
| **GitHub Owner** | `raza-ahmed-khan360` (Personal account — **do NOT use Go Execution org**) |
| **Vercel Team / Scope** | `Raza Ahmed's projects` (`team_PFDeUBMebck4zqebOgXpXOtB`) |
| **Vercel Project** | `tech-tears-revamp` (`prj_u6quL3gHIVG6x9xutrc8kF80SypH`) |
| **Local Workspace** | `d:\Lenovo\Business Model\tech-tears-reavamp` |

---

## 2. Reference Sites Studied

All three references provided by the user are Ghanaian IT hardware, electronics, and office solutions retailers:

1. **Canwest Limited** (`https://canwestltd.com/`)
   - Adopted: Top utility strip, hero slider, alternating 50/50 department split showcases, 4-card *"Why Shop With Us"* trust bar, dark 3×2 **"Technology Solutions"** grid, 4-column dark footer + WhatsApp CTA.
   - Removed: Loud red promo clutter and heavy marketing paragraphs.
2. **Get4Less Ghana** (`https://get4lessghana.com/`)
   - Adopted: Partner brand strip, category tile selector, structured department showcase cards with brand chips, trust pillars.
   - Removed: Repetitive carousel sprawl and festive ribbon noise.
3. **CompuGhana** (`https://compughana.com/`)
   - Adopted: Airy whitespace rhythm, crisp 4-column product cards, continuous partner marquee, focused bottom lead-capture band.

---

## 3. Non-Negotiable Design & UX Decisions

* **Aesthetic Direction:** *Nordic Editorial Commerce* — bold, clean, professional, generous whitespace, anti-AI-slop, zero fluffy copy.
* **Typography (100% Serif):**
  * Display / Headings / Product Titles: **`Playfair Display`** (`--font-playfair`, with refined italic cobalt accents)
  * Body / Technical Specs / UI / Tabular Pricing: **`Source Serif 4`** (`--font-source-serif`, `tabular-nums`)
* **Strictly Cool Color Palette** (`src/app/globals.css`):
  * Canvas & Surfaces: Glacial White (`#FFFFFF`), Ice Mist (`#F4F7FA`), Frost (`#E7EEF6`)
  * Dark Sections & Footer: Deep Midnight Navy (`#061224`), Card Navy (`#0C1D36`), Abyssal Navy (`#040B16`)
  * Typography & Hairlines: Ink Navy (`#081529`), Cool Slate (`#2C435E`), Muted Fjord (`#5B7491`), Border Hairline (`#D8E3EF`)
  * Accents: Royal Cobalt (`#1B4FD8`), Glacier Sky (`#38BDF8`)
* **Logo Rule ("No Grey"):**
  * User explicitly requested not to use the grey logo version/background.
  * Implemented as a crisp inline vector SVG (`src/components/BrandLogo.tsx`) faithful to the Tech Tears circuit-`E` logo:
    * Light variant (header): **Deep Midnight Navy (`#081529`)** + **Signal Red (`#E11D2E`)** circuit `E` & bar.
    * Dark variant (footer & preloader): **Pure White (`#FFFFFF`)** + **Signal Red (`#F42537`)** circuit `E` & bar, with zero grey background box.
* **Conversion Model (Pure WhatsApp Inquiry — NO Cart):**
  * Owner requested an inquiry-based storefront without a traditional e-commerce cart/checkout.
  * Every product card, solution card, contact form, and product detail page routes directly to Tech Tears' WhatsApp (`src/lib/whatsapp.ts`) with pre-filled product name, SKU, listed price, selected quantity, and optional customer note.
* **First-Visit-Only Homepage Preloader (`src/components/HomePreloader.tsx`):**
  * Deep abyssal navy curtain (`#040B16`) revealing the white/red Tech Tears logo and a slender cobalt-glacier hairline progress bar before lifting smoothly.
  * Persisted via `sessionStorage` (`techtears_home_intro_v1`) so it runs **only once per session on first homepage load** and never replays when navigating back to `/` from `/shop` or `/products/[slug]`.

---

## 4. Tech Stack & Codebase Architecture

* **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
* **UI / Motion / Icons:** React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`, Framer Motion `15.0.3`, Lucide React `1.94.0`

### Key Files

| Path | Responsibility |
| :--- | :--- |
| `src/app/layout.tsx` | Self-hosts variable `Playfair Display` & `Source Serif 4` via `@fontsource-variable/*`, global SEO metadata |
| `src/app/globals.css` | Cool color palette CSS custom properties, typography helpers, marquee & nav underline animations |
| `src/app/page.tsx` | Homepage combining preloader + editorial sections + Showroom teaser + navbar/footer/floating WhatsApp |
| `src/app/shop/page.tsx` | Full interactive Hardware Catalog (`/shop`) wrapped in `<Suspense>` |
| `src/app/products/[slug]/page.tsx` | Statically generated Product Detail Pages (12 routes) with dynamic metadata |
| `src/app/about/page.tsx` | Dedicated About Us page (`/about`) with 4 showroom photo slots, Director leadership profile, and brand grid |
| `src/app/solutions/page.tsx` | Dedicated Enterprise IT Solutions page (`/solutions`) with 3-step procurement process and 6 package breakdowns |
| `src/app/contact/page.tsx` | Dedicated Contact Us page (`/contact`) with direct channel cards, WhatsApp inquiry composer, and Accra showroom hours |
| `src/app/terms/page.tsx` | Terms & Conditions route (`/terms`) rendered via `PolicyDocument` |
| `src/app/returns/page.tsx` | Refund & Return Policy route (`/returns`) rendered via `PolicyDocument` |
| `src/data/site.ts` | Single source of truth for `SITE_CONFIG`, `HERO_SLIDES`, `PARTNER_BRANDS`, `CATEGORIES`, `PRODUCTS`, `SOLUTIONS`, `PROCUREMENT_STEPS`, `ABOUT_CONFIG`, `TRUST_STANDARDS` |
| `src/data/inventory.ts` | Centralized SKU-keyed 3-state stock map (`in-stock`, `low-stock`, `out-of-stock`) for fast daily Excel/sheet updates |
| `src/data/policies.ts` | Editable structured legal copy for `/terms` (`TERMS_POLICY`) and `/returns` (`RETURNS_POLICY`) |
| `src/lib/whatsapp.ts` | Status-aware `buildProductWhatsAppUrl()` (handles restock/pre-order on `out-of-stock`) & `buildGeneralWhatsAppUrl()` |
| `src/components/BrandLogo.tsx` | Crisp vector Tech Tears Ltd. logo (`light` navy/red & `dark` white/red variants) |
| `src/components/PartnerBrandLogos.tsx` | 12 inline SVG vector partner brand marks/wordmarks (cool-slate at rest, brand accent on hover) |
| `src/components/HomePreloader.tsx` | First-visit-only sessionStorage homepage curtain preloader |
| `src/components/MotionPrimitives.tsx` | Restrained `Reveal`, `StaggerGrid`, `StaggerItem` using `EDITORIAL_EASE` (`[0.22, 1, 0.36, 1]`) |
| `src/components/Navbar.tsx` | Top utility strip, sticky header (`Home`, `Products ▾` category mega-dropdown, `Solutions`, `About Us`, `Contact`), mobile accordion drawer, `⌘K` Quick Search with stock dots |
| `src/components/HeroSection.tsx` | 3-slide asymmetrical editorial split hero with progress indicators & 2×2 Hero trust badges strip |
| `src/components/PartnerStrip.tsx` | Seamless authorized partner official SVG brand logo marquee linking to `/shop?brand=...` |
| `src/components/CategoryStrip.tsx` | 7-tile 12-column asymmetric studio photography Bento Grid linking to `/shop?category=...` |
| `src/components/FeaturedSection.tsx` | Tabbed 4-column featured hardware grid with Framer Motion underline |
| `src/components/DepartmentShowcases.tsx` | Alternating 50/50 department spotlights with restrained scroll-linked parallax & stock status rows |
| `src/components/SolutionsSection.tsx` | Deep Midnight Navy Awwwards-style hairline editorial rows (`01`–`06`) with desktop/laptop floating hover image preview & inactive row dimming, linking to `/solutions` |
| `src/components/ShowroomTeaserSection.tsx` | Homepage Accra Showroom & Heritage metrics teaser linking to `/about` |
| `src/components/AboutPageClient.tsx` | Dedicated About Us UI (metrics, 4 showroom photography slots, Director card, brand proof grid, showroom visit block) |
| `src/components/PolicyDocument.tsx` | Shared editorial document renderer for `/terms` and `/returns` |
| `src/components/TrustAndInquirySection.tsx` | 4-column standards strip + 3-field direct WhatsApp inquiry composer |
| `src/components/ProductCard.tsx` | Hardware card with 3-state stock pill, multi-angle hover image crossfade, and status-aware WhatsApp CTA |
| `src/components/ShopCatalogClient.tsx` | Strictly URL-synced category & brand filters (`useSearchParams` + `router.replace`), `In Stock Only` toggle, search, sort, sourcing bar |
| `src/components/ProductDetailClient.tsx` | Studio image gallery, 3-state stock badge + note, highlights, quantity selector with live total, note input, status-aware WhatsApp CTA, Call/Copy actions, specs table, related products |
| `src/components/Footer.tsx` | 4-column deep navy footer with About Us, Solutions, Contact, Terms & Conditions, and Refund & Return Policy links |
| `src/components/FloatingWhatsApp.tsx` | Discreet bottom-right WhatsApp pill (used on all pages except `/products/[slug]`) |
| `public/images/*` | 9 bespoke cool-lit studio hardware images (`hero-laptop.jpg`, `hero-office-print.jpg`, `hero-security-network.jpg`, `cat-networking.jpg`, `showcase-computing.jpg`, `showcase-printing.jpg`, `prod-monitor.jpg`, `prod-ups.jpg`, `prod-accessories.jpg`) |

---

## 5. Verification & Fixes Log

* **React 19 Lint Fix (`HomePreloader.tsx`):** Avoided synchronous `setState` in `useEffect` (`react-hooks/set-state-in-effect`) by scheduling visibility inside `requestAnimationFrame`.
* **Next.js 16 Cache Components Fix (`Footer.tsx` & `policies.ts`):** Used literal dates (`2026`, `December 2026`) so all static routes prerender cleanly without blocking on current time.
* **Self-Hosted Variable Fonts (`layout.tsx` & `globals.css`):** Switched from build-time remote Google Fonts fetch to `@fontsource-variable/playfair-display` and `@fontsource-variable/source-serif-4` (including `latin-ext` Ghana Cedi `₵` glyph) for 100% deterministic offline and Vercel builds.
* **Client Round-1 Revamp (Anas Voice Notes, Dec 22, 2026):**
  * Replaced text partner names with 12 crisp inline SVG brand logos (`PartnerBrandLogos.tsx`).
  * Replaced `Brands` / `Shop` tabs with `Products ▾` category mega-dropdown (desktop & mobile accordion) + dedicated `/solutions`, `/about`, `/terms`, and `/returns` routes.
  * Fixed `/shop` live URL filter sync via `router.replace` so switching categories from the navbar while already on `/shop` updates immediately; added `In Stock Only` toggle.
  * Added SKU-keyed 3-state inventory layer (`src/data/inventory.ts`) with `In Stock`, `Low Stock`, and `Out of Stock` badges and restock-aware WhatsApp payloads.
  * Added restrained homepage engagement upgrades: multi-angle hover image crossfade on `ProductCard`, subtle scroll-linked parallax on `DepartmentShowcases`, and `ShowroomTeaserSection`.
* **Build, Lint & Browser Verification (22 Prerendered Routes):**
  * `npx tsc --noEmit`, `npm run lint`, and `npm run build` passed with **0 errors / 0 warnings**.
  * Verified across Desktop (`1440×900`) and Mobile (`390×844`): 0 horizontal overflow, live dropdown filter switching, `In Stock Only` filter (`12 → 11`), `Out of Stock` PDP WhatsApp restock payload, `FloatingWhatsApp` absent on `/products/[slug]`, and all new pages (`/about`, `/solutions`, `/terms`, `/returns`).

---

## 6. Pending / Next Steps (Before Owner Handover)

1. **Swap in Live Owner Info (`src/data/site.ts`):**
   - Update `SITE_CONFIG.whatsappNumber` (international format without `+`, e.g., `23324XXXXXXX`), `phoneDisplay`, `phoneHref`, `address`, `email`, and `hours`.
2. **Swap Showroom Photos & Director Details (`src/data/site.ts` → `ABOUT_CONFIG`):**
   - Place client's real showroom photos (`interior`, `shelves`, `overhead-board`, `standing-board`) and Director headshot in `public/images/about/` and set their paths in `ABOUT_CONFIG`.
3. **Swap Legal Copy (`src/data/policies.ts`):**
   - Replace provisional sections in `TERMS_POLICY` and `RETURNS_POLICY` with Tech Tears Ltd.'s approved legal text.
4. **Swap Mockup Catalog & Sync Daily Inventory (`src/data/site.ts` & `src/data/inventory.ts`):**
   - Replace the 12 mockup entries in `PRODUCTS` with Tech Tears' live SKUs, real `GH₵` prices, and photos; update daily stock statuses in `INVENTORY_BY_SKU` (or wire an automated Google Sheet/CSV sync once Anas shares his live sheet link).
5. **Vercel Auto-Deploys & Custom Domain:**
   - Connect `raza-ahmed-khan360/tech-tears-revamp` in Vercel Dashboard → **Settings → Git**, reset Install Command override OFF, and attach the owner's final `.com` or `.gh` domain once purchased.
