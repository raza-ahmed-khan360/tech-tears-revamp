# Project Memory — Tech Tears Ltd. Website Revamp

> Last updated: 2026-12-24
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
| **Local Workspace** | `/home/antigravity/raza-ahmed-khan360/tech-tears-revamp` |

---

## 2. Reference Sites & Client Feedback Studied

### Ghana Retail References
1. **Canwest Limited** (`https://canwestltd.com/`) — Top utility strip, hero slider, alternating 50/50 department showcases, trust strip, Enterprise Solutions section, 4-column dark footer + WhatsApp CTA.
2. **Get4Less Ghana** (`https://get4lessghana.com/`) — Partner brand strip, category bento selector, structured department showcase cards with brand chips.
3. **CompuGhana** (`https://compughana.com/`) — Airy spacing rhythm, 4-column product cards, continuous partner marquee, focused inquiry capture.

### Client Feedback Evolution (Anas — Tech Tears Ltd.)
- **Round 1 (Dec 22, 2026):** Keep first-visit preloader; replace text brand names with real logos; rename `Brands` to `Products` with category access in top nav; add dedicated `/about` (showroom photos + Director slot), `/solutions`, `/contact`, `/terms`, `/returns`; support 3-state SKU inventory (`In Stock`, `Low Stock`, `Out of Stock`) synced from daily sheet.
- **Round 2 (Dec 23–24, 2026):**
  - Switch palette from blue/navy to Tech Tears' showroom & logo colors: **Signal Red + Architectural Grey + Pitch Charcoal/Black + Pure White** (zero blue UI accents; product prices highlighted in bold **Signal Red**).
  - Switch typography from italic/slanted serif to **thick, bold, straight sans-serif** (`Plus Jakarta Sans` ExtraBold `800` + `Inter`, zero italic headings).
  - Trim verbose Hero & site-wide copy; add a **"Sale Offers & New Arrived Stock"** slider right at the top of the homepage.
  - Render all 12 partner brand logos in **permanent official full brand colors**.
  - Overhaul `/solutions` from text-heavy rows into a **visual, interactive SmoothUI `HoverExpand` deck + studio-photo `GlowCard` showcase**.
  - Build a clean 1-flag **Seasonal Theme Engine** (`SITE_CONFIG.seasonalTheme`) ready for Christmas or New Year right after launch.
  - Integrate **`@unlumen-ui`** and **`@smoothui`** component registries (`components.json` + project-level `.mcp.json`).

---

## 3. Non-Negotiable Design & UX Decisions

* **Aesthetic Direction:** High-contrast architectural hardware commerce — clean, bold, generous whitespace, concise factual copy, zero AI-slop.
* **Typography (Bold, Upright, Straight Sans-Serif — NO Italics):**
  * Display / Headings / Product Titles / Prices: **`Plus Jakarta Sans`** (`@fontsource-variable/plus-jakarta-sans`, weight `700`/`800`, upright)
  * Body / Technical Specs / UI / Tabular Pricing: **`Inter`** (`@fontsource-variable/inter`, `tabular-nums`)
* **Red, Grey & Charcoal Brand Palette** (`src/app/globals.css`):
  * Canvas & Architectural Greys: Pure White (`#FFFFFF`), Light Grey (`#F3F4F6`), Surface Grey (`#E5E7EB`), Hairline Border (`#D1D5DB`)
  * Dark Sections & Footer: Pitch Charcoal (`#111315`), Card Charcoal (`#181B1F`), Deep Black (`#0A0B0D`)
  * Typography: Ink Black (`#111315`), Steel Slate (`#3F4652`), Muted Grey (`#6B7280`)
  * Primary Accent: **Signal Red (`#E11D2E`)**, Hover Red (`#BE1222`), Vivid Dark-Surface Red (`#FF3347`), Soft Red Tint (`#FEF2F2`) — all product prices & primary CTAs use high-contrast Signal Red.
* **Logo Rule ("No Grey Box"):**
  * Crisp inline vector SVG (`src/components/BrandLogo.tsx`) faithful to the Tech Tears circuit-`E` logo:
    * Light variant (header): **Pitch Charcoal (`#111315`)** + **Signal Red (`#E11D2E`)** circuit `E` & bar.
    * Dark variant (footer & preloader): **Pure White (`#FFFFFF`)** + **Signal Red (`#FF2E40`)** circuit `E` & bar, with zero grey background box.
* **Conversion Model (Pure WhatsApp Inquiry — NO Cart):**
  * Pure inquiry-based storefront without a shopping cart or traditional checkout.
  * Every product card, deal card, solution card, contact form, and product detail page routes directly to Tech Tears' WhatsApp (`src/lib/whatsapp.ts`) with pre-filled SKU, price, quantity, stock status, and optional customer note.
* **First-Visit-Only Homepage Preloader (`src/components/HomePreloader.tsx`):**
  * Deep charcoal/black curtain (`#0A0B0D`) revealing the white/red Tech Tears logo and Signal Red progress bar before lifting smoothly.
  * Persisted via `sessionStorage` (`techtears_home_intro_v1`) so it runs **only once per session on first homepage load**.

---

## 4. Tech Stack & Codebase Architecture

* **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
* **UI / Motion / Icons:** React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`, Framer Motion `15.0.3`, `motion`, Lucide React `1.94.0`, `clsx`, `tailwind-merge`, `class-variance-authority`, `react-use-measure`
* **Registries & Project MCP:** `components.json` (`@unlumen-ui`, `@smoothui`) + `.mcp.json` (`npx shadcn@latest mcp`)

### Key Files

| Path | Responsibility |
| :--- | :--- |
| `components.json` & `.mcp.json` | Project-level shadcn registry config for `@unlumen-ui` and `@smoothui` + shadcn MCP server |
| `src/app/layout.tsx` | Self-hosts variable `Plus Jakarta Sans` & `Inter` via `@fontsource-variable/*`, global SEO metadata |
| `src/app/globals.css` | Red/Grey/Charcoal CSS custom properties, typography helpers, marquee & nav underline animations |
| `src/app/page.tsx` | Homepage combining preloader + `SeasonalBanner` + Hero + full-color Partner marquee + `DealsAndArrivalsSection` + Bento Grid + Featured + Showcases + Solutions hover list + Showroom teaser + Trust/Inquiry |
| `src/app/shop/page.tsx` | Full interactive Hardware Catalog (`/shop`) wrapped in `<Suspense>` + `SeasonalBanner` |
| `src/app/products/[slug]/page.tsx` | Statically generated Product Detail Pages (12 routes) with dynamic metadata + `SeasonalBanner` (no `FloatingWhatsApp`) |
| `src/app/about/page.tsx` | Dedicated About Us page (`/about`) with Red metrics, 4 showroom photo slots, Director leadership profile, and full-color brand grid |
| `src/app/solutions/page.tsx` | Dedicated visual Enterprise IT Solutions page (`/solutions`) rendered via `SolutionsPageClient` |
| `src/app/contact/page.tsx` | Dedicated Contact Us page (`/contact`) with direct channel cards, WhatsApp inquiry composer, and Accra showroom hours |
| `src/app/terms/page.tsx` & `src/app/returns/page.tsx` | Terms & Conditions (`/terms`) and Refund & Return Policy (`/returns`) rendered via `PolicyDocument` |
| `src/data/site.ts` | Single source of truth for `SITE_CONFIG` (including `seasonalTheme`), `SEASONAL_CAMPAIGNS`, `HERO_SLIDES`, `PARTNER_BRANDS`, `CATEGORIES`, `PRODUCTS`, `SOLUTIONS`, `PROCUREMENT_STEPS`, `ABOUT_CONFIG`, `TRUST_STANDARDS` |
| `src/data/inventory.ts` | Centralized SKU-keyed 3-state stock map (`in-stock`, `low-stock`, `out-of-stock`) for fast daily Excel/sheet updates |
| `src/data/policies.ts` | Editable structured legal copy for `/terms` (`TERMS_POLICY`) and `/returns` (`RETURNS_POLICY`) |
| `src/lib/whatsapp.ts` | Status-aware `buildProductWhatsAppUrl()` & `buildGeneralWhatsAppUrl()` |
| `src/components/smoothui/*` | SmoothUI components (`InfiniteSlider`, `GlowCard`, `HoverExpand` with React 19 `useSyncExternalStore` + Next `<Image>`) |
| `src/components/unlumen-ui/*` | Unlumen UI components (`GlowingBadge`, `MagneticWrap`, `TextReveal`) |
| `src/components/SeasonalBanner.tsx` | Site-wide seasonal promo bar controlled by `SITE_CONFIG.seasonalTheme` (`"none" \| "christmas" \| "new-year"`) |
| `src/components/DealsAndArrivalsSection.tsx` | Homepage top interactive slider toggling `Sale Items` & `New Arrived Stock` with bold Signal Red prices & savings ribbons |
| `src/components/SolutionsPageClient.tsx` | Visual Solutions showcase with interactive 6-panel SmoothUI `HoverExpand` deck, 3-step visual strip, and 6 studio-photo `GlowCard`s |
| `src/components/PartnerBrandLogos.tsx` & `PartnerStrip.tsx` | 12 permanent full-color SVG partner logos inside a SmoothUI `InfiniteSlider` marquee |
| `src/components/BrandLogo.tsx` | Crisp vector Tech Tears Ltd. logo (`light` charcoal/red & `dark` white/red variants) |
| `src/components/Navbar.tsx` | Top utility strip, sticky header (`Home`, `Products ▾` category mega-dropdown, `Solutions`, `About Us`, `Contact`), Signal Red WhatsApp CTA, mobile drawer, `⌘K` Quick Search with bold Red prices |
| `src/components/HeroSection.tsx` | 3-slide split hero with `TextReveal` bold straight headline, single-line subline, `MagneticWrap` CTAs, live Red-priced showroom spotlight card, and 2×2 trust badges |
| `src/components/CategoryStrip.tsx` | 7-tile 12-column studio photography Bento Grid linking to `/shop?category=...` |
| `src/components/ProductCard.tsx` & `ProductDetailClient.tsx` | Hardware cards (`GlowCard`) & PDP with bold Signal Red prices, savings pills, 3-state stock badges, and status-aware WhatsApp CTAs |
| `public/images/*` | 9 studio hardware images (`hero-laptop.jpg`, `hero-office-print.jpg`, `hero-security-network.jpg`, `cat-networking.jpg`, `showcase-computing.jpg`, `showcase-printing.jpg`, `prod-monitor.jpg`, `prod-ups.jpg`, `prod-accessories.jpg`) |

---

## 5. Verification & Fixes Log

* **Self-Hosted Variable Fonts (`layout.tsx` & `globals.css`):** Self-hosted `@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/inter` (including `latin-ext` Ghana Cedi `₵` glyph) for 100% deterministic offline and Vercel builds.
* **React 19 Lint Safety (`HomePreloader.tsx` & `HoverExpand`):** Avoided synchronous `setState` in `useEffect` (`react-hooks/set-state-in-effect`) using `requestAnimationFrame` in `HomePreloader` and `useSyncExternalStore` in `HoverExpand`.
* **Next.js 16 Cache Components (`next.config.ts`, `Footer.tsx`, `policies.ts`):** Kept literal static dates (`2026`, `December 2026`) so all 23 routes prerender cleanly with `cacheComponents: true`.
* **Round-2 Build, Lint & Browser QA (Dec 24, 2026 — 23 Prerendered Routes):**
  * `npm run lint`, `npx tsc --noEmit`, and `npm run build` passed with **0 errors / 0 warnings**.
  * Verified via Browser QA across Desktop (`1440×900`) and Mobile (`390×844`) on `/`, `/solutions`, `/shop`, `/products/hp-elitebook-840-g11`, `/about`, and `/contact`:
    * **0 page/JS errors**, **0 horizontal overflow** on desktop and mobile.
    * **0 leftover blue UI classes** and **0 italic headings/UI text**.
    * Verified full-color 12-brand marquee, `Sale Items` / `New Arrived Stock` tab switching & Signal Red prices, SmoothUI `HoverExpand` panel expansion on `/solutions`, Red active pills on `/shop`, and `FloatingWhatsApp` absent on `/products/[slug]`.
    * Polished mobile Hero 2×2 trust badge labels so text wraps cleanly without ellipsis clipping on `390px` viewports.

---

## 6. Pending / Next Steps (Before Owner Handover)

1. **Activate Live WhatsApp Number (`src/data/site.ts`):**
   - Official details are already live site-wide: **Address (`East Legon, Boundary Road, near ANC Mall · Accra, Ghana`)**, **Slogan (`Smart Tech, Smarter Life.`)**, **Primary / WhatsApp (`+233 54 461 9565`)**, **Secondary (`+233 53 021 7343`)**, **Helpline / Complaints (`+233 54 766 9062`)**, **Director (`Fahad Khan`)**, and **Sales Team (`Ben` & `Taha`)**.
   - Per owner request, `SITE_CONFIG.whatsappNumber` is intentionally blank (`""`) pre-launch — set `whatsappNumber: "233544619565"` at launch, and confirm final `email` / `hours`.
2. **Optional Seasonal Theme Activation (`src/data/site.ts`):**
   - Flip `SITE_CONFIG.seasonalTheme` from `"none"` to `"christmas"` or `"new-year"` when ready to display the festive top ribbon across all pages.
3. **Upload Showroom Photos & Director Portrait (`src/data/site.ts` → `ABOUT_CONFIG`):**
   - Place client's real showroom photos (`interior`, `shelves`, `overhead-board`, `standing-board`) and Director headshot in `public/images/about/` and set their paths in `ABOUT_CONFIG`.
4. **Swap Legal Copy (`src/data/policies.ts`):**
   - Replace provisional sections in `TERMS_POLICY` and `RETURNS_POLICY` with Tech Tears Ltd.'s approved legal text once provided.
5. **Swap Mockup Catalog & Sync Daily Inventory (`src/data/site.ts` & `src/data/inventory.ts`):**
   - Replace the 12 mockup entries in `PRODUCTS` with Tech Tears' live SKUs, real `GH₵` prices, and photos; update daily stock statuses in `INVENTORY_BY_SKU`.
6. **Vercel Auto-Deploys & Custom Domain:**
   - Connect `raza-ahmed-khan360/tech-tears-revamp` in Vercel Dashboard → **Settings → Git** (under `Raza Ahmed's projects`), reset Install Command override OFF, and attach the owner's final `.com` or `.gh` domain once purchased.
