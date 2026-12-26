# Tech Tears Ltd. — Project Handover Guide

> **Live Production Site:** https://tech-tears-revamp.vercel.app
> **GitHub Repository:** https://github.com/raza-ahmed-khan360/tech-tears-revamp (`main`)
> **Vercel Team / Project:** `Raza Ahmed's projects` → `tech-tears-revamp`
> **Stack:** Next.js `16.5.3` (App Router, Turbopack) · React `19.3.1` · TypeScript `5` · Tailwind CSS `4.3.3` · Framer Motion `15.0.3` · SmoothUI & Unlumen UI (`components.json` / `.mcp.json`) · Lucide React `1.94.0`

---

## 1. Local Development Setup

### Prerequisites
- **Node.js** `20+` (verified on `v22.19.0`)
- **npm** `10+`

### Run Locally
```bash
git clone https://github.com/raza-ahmed-khan360/tech-tears-revamp.git
cd tech-tears-revamp
npm install
npm run dev
```
Open http://localhost:3000 in your browser.

### Quality & Build Commands
```bash
npm run lint          # ESLint (Next.js + React 19 hooks + TypeScript)
npx tsc --noEmit      # Strict TypeScript typecheck
npm run build         # Production build (prerenders all 23 routes)
npm run start         # Run production server locally on port 3000
```

---

## 2. Owner Go-Live Checklist (Updating Live Content)

Almost all business details, products, hero slides, brands, seasonal campaigns, and solutions live in **one file**: `src/data/site.ts`.

### A. Update Company Contact, WhatsApp Number & Seasonal Theme
Open `src/data/site.ts` and edit `SITE_CONFIG`:

```ts
export const SITE_CONFIG = {
  name: "Tech Tears Ltd.",
  tagline: "Smart Tech, Smarter Life · Authorized IT Hardware & Solutions",
  slogan: "Smart Tech, Smarter Life.",
  currency: "GH₵",
  location: "East Legon, Accra · Ghana",
  address: "East Legon, Boundary Road, near ANC Mall · Accra, Ghana",
  phoneDisplay: "+233 54 461 9565",
  phoneHref: "tel:+233544619565",
  secondaryPhoneDisplay: "+233 53 021 7343",
  secondaryPhoneHref: "tel:+233530217343",
  helplineDisplay: "+233 54 766 9062",
  helplineHref: "tel:+233547669062",
  whatsappNumber: "", // Intentionally blank until launch — set to "233544619565" to activate WhatsApp routing
  email: "sales@techtearsltd.com",
  seasonalTheme: "none" as "none" | "christmas" | "new-year",
  hours: {
    weekdays: "Mon – Fri · 08:30 – 18:00",
    saturday: "Saturday · 09:30 – 16:00",
  },
} as const;
```

> **Important:**
> - `whatsappNumber` is intentionally blank (`""`) pre-launch so WhatsApp buttons do not attach a phone number yet. When ready to go live, set `whatsappNumber: "233544619565"` (digits only, international format without `+`). Every product card, deal card, detail page CTA, solution card, floating WhatsApp button, and inquiry composer reads from this single value.
> - **Christmas / New Year Theme Toggle:** Change `seasonalTheme` from `"none"` to `"christmas"` or `"new-year"` to activate the site-wide festive top ribbon (`SeasonalBanner.tsx`) across every page. Customize banner copy inside `SEASONAL_CAMPAIGNS` in `src/data/site.ts`.

### B. Add, Edit, or Remove Products (Sale Items & New Arrivals)
In `src/data/site.ts`, edit the `PRODUCTS` array. Each product automatically appears on `/shop`, powers quick search (`⌘K` / `Ctrl+K`), and generates its own static route at `/products/<slug>`:

```ts
{
  id: "unique-id",
  slug: "url-friendly-slug",           // Route becomes /products/url-friendly-slug
  sku: "TT-HP-840G11",
  name: "HP EliteBook 840 G11",
  brand: "HP",                         // Matches brand filter on /shop
  category: "laptops",                 // laptops | printers | monitors | networking | security | power | accessories
  categoryLabel: "Laptops",
  price: 18400,                        // Displayed in bold Signal Red across all views
  comparePrice: 19800,                 // Setting comparePrice > price automatically puts the unit in "Sale Items" with a "SAVE GH₵ ..." ribbon
  isNewArrival: true,                  // Setting true automatically puts the unit in "New Arrived Stock" on the homepage top slider
  specLine: 'Core Ultra 7 · 16GB DDR5 · 512GB NVMe · 14" WUXGA',
  summary: "One crisp factual sentence describing the unit.",
  image: "/images/hero-laptop.jpg",
  gallery: ["/images/hero-laptop.jpg", "/images/showcase-computing.jpg"],
  badge: "Featured",                   // Optional: "Featured" | "New" | "Corporate" | "Popular" | "Sale"
  inStock: true,
  warranty: "1-Year Authorized HP Warranty",
  specs: [
    { label: "Processor", value: "Intel Core Ultra 7 155U (12-Core)" },
  ],
  highlights: [
    "Concise factual highlight bullet",
  ],
}
```

### C. Replace or Add Images
Place optimized `.jpg` / `.webp` / `.png` files inside `public/images/` and reference them as `"/images/<filename>"`:
- **Hero slides (`HERO_SLIDES`):** Recommended `16:10` or `16:9` landscape (`~1600×1000`), clean studio backgrounds.
- **Products & Department Showcases:** Recommended `4:3` landscape (`~1200×900`) on light neutral studio backdrops.

### D. Daily Inventory Stock Updates (`src/data/inventory.ts`)
Open `src/data/inventory.ts` and update any SKU's `status` directly from the showroom Excel/sheet ledger:
```ts
export const INVENTORY_BY_SKU: Record<string, InventoryEntry> = {
  "TT-HP-840G11": { status: "in-stock" },
  "TT-LN-X1CG12": { status: "low-stock", note: "2 units remaining" },
  "TT-CS-CBS250": { status: "out-of-stock", note: "Restocking soon · Pre-order via WhatsApp" },
};
```
Setting `"out-of-stock"` automatically updates the badge across homepage cards, `/shop`, quick search, and `/products/[slug]`, and switches the WhatsApp CTA to a restock/pre-order inquiry.

### E. Update About Us Showroom Photos & Director Profile (`src/data/site.ts`)
Place real showroom photographs in `public/images/about/` and assign them inside `ABOUT_CONFIG`:
- `showroomPhotos`: 4 dedicated slots (`interior`, `shelves`, `overhead-board`, `standing-board`) — replace `image: null` with `image: "/images/about/<filename>.jpg"`.
- `director`: update `name`, `role`, `quote`, `bio`, and `image: "/images/about/director.jpg"`.

### F. Update Terms & Conditions / Refund Policy (`src/data/policies.ts`)
Replace the provisional sections in `TERMS_POLICY` (`/terms`) and `RETURNS_POLICY` (`/returns`) with Tech Tears Ltd.'s approved copy and remove or update `draftNote`.

---

## 3. Feature Maintenance Reference

### Direct WhatsApp Inquiry Flow (`src/lib/whatsapp.ts`)
- **No cart / checkout** by design — pure inquiry-based sales flow.
- `buildProductWhatsAppUrl(product, quantity, stockStatus)` formats product name, SKU, listed price, quantity, and stock-aware closing text.
- `buildGeneralWhatsAppUrl(topic, customMessage)` handles Hero CTAs, Enterprise Solutions packages (`/solutions`), Header button, Floating button, and the Inquiry Composer.

### First-Visit-Only Homepage Preloader (`src/components/HomePreloader.tsx`)
- Runs **only on the first visit to `/`** within a browser session using `window.sessionStorage.getItem("techtears_home_intro_v1")`.
- Navigating to inner pages and returning to `/` does **not** replay the loader.
- **To test/replay locally:** Open an Incognito window or run `sessionStorage.removeItem("techtears_home_intro_v1")` in browser DevTools and refresh `/`.

### Brand Logo (`src/components/BrandLogo.tsx`)
- Rendered as a crisp inline SVG with two variants (no grey text, no grey background box):
  - `<BrandLogo variant="light" />` — Pitch Charcoal (`#111315`) + Signal Red (`#E11D2E`) for white headers.
  - `<BrandLogo variant="dark" />` — Pure White (`#FFFFFF`) + Signal Red (`#FF2E40`) for dark footer & preloader.

### Design Tokens, Fonts & Animation Registries
- **Palette (`src/app/globals.css`):** Red, Grey, Charcoal, and White tokens (`--accent-red: #e11d2e`, `--bg-canvas: #ffffff`, `--bg-ice: #f3f4f6`, `--bg-midnight: #111315`, `--bg-abyss: #0a0b0d`, `--ink-navy: #111315`).
- **Fonts (`src/app/layout.tsx`):** Self-hosted `@fontsource-variable/plus-jakarta-sans` (ExtraBold `800` straight headings) and `@fontsource-variable/inter` (body & `tabular-nums` prices) — zero external font network calls at build time.
- **UI Registries (`components.json` & `.mcp.json`):** Configured for `@unlumen-ui` (`https://ui.unlumen.com/r/{name}.json`) and `@smoothui` (`https://smoothui.dev/r/{name}.json`) via shadcn CLI/MCP. Used for `InfiniteSlider`, `GlowCard`, `HoverExpand`, `GlowingBadge`, `MagneticWrap`, and `TextReveal`.

### Shop Filtering & Quick Search
- `/shop` reads and updates `?category=` and `?brand=` query params live (`router.replace`), plus an `In Stock Only` filter.
- Pressing **`⌘K`** (macOS) or **`Ctrl+K`** (Windows/Linux) anywhere on the site opens the instant hardware search modal inside `Navbar.tsx`.

---

## 4. Vercel Hosting, Auto-Deploys & Custom Domain

### Current Production Setup
- Hosted under personal team **`Raza Ahmed's projects`** on project **`tech-tears-revamp`** (**never** Go Execution org).
- Default production domain: https://tech-tears-revamp.vercel.app

### Enable Automatic Deploys on `git push`
Because the initial deployment was triggered directly before GitHub Login Connection was linked on Vercel:
1. Open **Vercel Dashboard → `tech-tears-revamp` → Settings → Git**.
2. Click **Connect Git Repository** and select **`raza-ahmed-khan360/tech-tears-revamp`** (`main`).
3. Go to **Settings → Build and Development Settings → Install Command**, toggle **Override** OFF (so Vercel uses standard `npm install` directly from the linked repo).
4. Future pushes to `main` will automatically build and deploy to production.

### Attach a Custom Domain (e.g., `techtearsltd.com` or `.gh`)
1. Go to **Vercel Dashboard → `tech-tears-revamp` → Settings → Domains**.
2. Add your apex domain (`techtearsltd.com`) and `www.techtearsltd.com`.
3. Configure DNS records at your domain registrar as instructed by Vercel (`A` record `76.76.21.21` for apex, `CNAME` `cname.vercel-dns.com` for `www`). SSL certificates provision automatically.

---

## 5. Technical Guardrails for Future Edits

1. **Next.js 16 Cache Components (`next.config.ts`):** `cacheComponents: true` is enabled. Do not call `new Date()` or `Math.random()` directly inside statically prerendered Server Components.
2. **`useSearchParams()` in App Router:** Keep `ShopCatalogClient` wrapped inside `<Suspense>` in `src/app/shop/page.tsx` so static prerendering succeeds cleanly.
3. **React 19 ESLint Rules:** Avoid calling `setState` synchronously inside `useEffect` bodies (`react-hooks/set-state-in-effect`); use `useSyncExternalStore` or event/rAF callbacks.
4. **No `FloatingWhatsApp` on `/products/[slug]`:** Keep it omitted on product detail pages so it never overlaps `Call Sales` / `Copy Specs`.
5. **No Cart / Concise Copy:** Keep copy crisp and visual-first across all sections.
