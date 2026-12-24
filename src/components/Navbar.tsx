"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Menu,
  X,
  MessageCircle,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Laptop,
  Printer,
  Monitor,
  Network,
  ShieldCheck,
  Zap,
  Mouse,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  CATEGORIES,
  CategoryItem,
  PRODUCTS,
  SITE_CONFIG,
  formatPrice,
} from "@/data/site";
import { getProductStock } from "@/data/inventory";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_ICONS: Record<
  CategoryItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  laptop: Laptop,
  printer: Printer,
  monitor: Monitor,
  network: Network,
  shield: ShieldCheck,
  zap: Zap,
  mouse: Mouse,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setProductsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const openProductsMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setProductsMenuOpen(true);
  };

  const scheduleCloseProductsMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setProductsMenuOpen(false);
    }, 140);
  };

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.sku.toLowerCase().includes(trimmed) ||
        p.specLine.toLowerCase().includes(trimmed)
    ).slice(0, 6);
  }, [query]);

  const isHomeActive = pathname === "/";
  const isProductsActive =
    pathname.startsWith("/shop") || pathname.startsWith("/products");
  const isSolutionsActive = pathname.startsWith("/solutions");
  const isAboutActive = pathname.startsWith("/about");
  const isContactActive = pathname.startsWith("/contact");

  return (
    <>
      {/* Clean Top Utility Strip */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-slate)]">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between px-6 text-xs lg:px-12">
          <p className="truncate font-medium tracking-[0.03em]">
            {SITE_CONFIG.tagline}
          </p>
          <div className="hidden items-center gap-6 sm:flex">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-red)]" />
              {SITE_CONFIG.location}
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-[var(--ink-navy)] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent-red)]" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-[var(--border-hairline)] bg-white/95 shadow-[0_6px_28px_-18px_rgba(10,11,13,0.16)] backdrop-blur-md"
            : "border-[var(--border-hairline)]/80 bg-white/98"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6 lg:px-12">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-red)]"
            aria-label="Tech Tears Ltd. Home"
          >
            <BrandLogo variant="light" className="h-11 w-auto sm:h-12" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-8 md:flex lg:gap-9"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              data-active={isHomeActive}
              className={`nav-underline text-[15px] tracking-[-0.005em] transition-colors ${
                isHomeActive
                  ? "font-bold text-[var(--ink-navy)]"
                  : "font-medium text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
              }`}
            >
              Home
            </Link>

            {/* Products Direct Link + Hover/Click Category Dropdown */}
            <div
              ref={dropdownRef}
              className="relative flex items-center gap-1"
              onMouseEnter={openProductsMenu}
              onMouseLeave={scheduleCloseProductsMenu}
            >
              <Link
                href="/shop"
                onClick={() => setProductsMenuOpen(false)}
                data-active={isProductsActive || productsMenuOpen}
                className={`nav-underline text-[15px] tracking-[-0.005em] transition-colors ${
                  isProductsActive || productsMenuOpen
                    ? "font-bold text-[var(--ink-navy)]"
                    : "font-medium text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
                }`}
              >
                Products
              </Link>
              <button
                type="button"
                onClick={() => setProductsMenuOpen((prev) => !prev)}
                aria-expanded={productsMenuOpen}
                aria-haspopup="menu"
                aria-label="Toggle product categories menu"
                className="inline-flex h-6 w-5 items-center justify-center rounded-sm text-[var(--ink-slate)] transition-colors hover:text-[var(--ink-navy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-red)]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    productsMenuOpen
                      ? "rotate-180 text-[var(--accent-red)]"
                      : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {productsMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full z-50 mt-4 w-[540px] -translate-x-1/2 border border-[var(--border-hairline)] bg-white shadow-[0_24px_60px_-24px_rgba(10,11,13,0.28)]"
                    role="menu"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/75 px-5 py-3">
                      <span className="text-[11px] font-bold tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                        Hardware Departments
                      </span>
                      <Link
                        href="/shop"
                        onClick={() => setProductsMenuOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-red)] transition-colors hover:text-[var(--ink-navy)]"
                      >
                        <span>All Products ({PRODUCTS.length})</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-1 p-3">
                      {CATEGORIES.map((cat) => {
                        const Icon = CATEGORY_ICONS[cat.icon];
                        return (
                          <Link
                            key={cat.id}
                            href={`/shop?category=${cat.id}`}
                            onClick={() => setProductsMenuOpen(false)}
                            role="menuitem"
                            className="group flex items-center gap-3.5 border border-transparent px-3.5 py-3 transition-all hover:border-[var(--border-hairline)] hover:bg-[var(--bg-ice)]/80"
                          >
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] transition-colors group-hover:border-[var(--accent-red)] group-hover:bg-[var(--accent-red)] group-hover:text-white">
                              <Icon className="h-4 w-4 stroke-[1.75]" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-[15px] font-bold text-[var(--ink-navy)] transition-colors group-hover:text-[var(--accent-red)]">
                                {cat.shortLabel}
                              </p>
                              <p className="truncate text-xs text-[var(--ink-muted)]">
                                {cat.countLabel}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3 text-xs">
                      <span className="text-[var(--ink-muted)]">
                        Custom corporate SKU?
                      </span>
                      <a
                        href={buildGeneralWhatsAppUrl("Custom Hardware Sourcing")}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setProductsMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 font-bold text-[var(--ink-navy)] transition-colors hover:text-[var(--accent-red)]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-red)]" />
                        <span>Ask Sales Desk</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/solutions"
              data-active={isSolutionsActive}
              className={`nav-underline text-[15px] tracking-[-0.005em] transition-colors ${
                isSolutionsActive
                  ? "font-bold text-[var(--ink-navy)]"
                  : "font-medium text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
              }`}
            >
              Solutions
            </Link>

            <Link
              href="/about"
              data-active={isAboutActive}
              className={`nav-underline text-[15px] tracking-[-0.005em] transition-colors ${
                isAboutActive
                  ? "font-bold text-[var(--ink-navy)]"
                  : "font-medium text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
              }`}
            >
              About Us
            </Link>

            <Link
              href="/contact"
              data-active={isContactActive}
              className={`nav-underline text-[15px] tracking-[-0.005em] transition-colors ${
                isContactActive
                  ? "font-bold text-[var(--ink-navy)]"
                  : "font-medium text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/80 px-3.5 text-sm font-medium text-[var(--ink-slate)] transition-all hover:border-[var(--ink-navy)]/35 hover:bg-[var(--bg-ice)] hover:text-[var(--ink-navy)]"
              aria-label="Search hardware catalog"
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--border-hairline)] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ink-muted)] lg:inline">
                ⌘K
              </kbd>
            </button>

            <a
              href={buildGeneralWhatsAppUrl("Hardware & Pricing Inquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-[var(--accent-red)] px-5 text-sm font-bold text-white transition-all duration-300 hover:bg-[var(--accent-red-hover)] sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-navy)] md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--border-hairline)] bg-white md:hidden"
            >
              <div className="flex flex-col space-y-1 px-6 py-6">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[var(--border-hairline)]/60 py-3 font-display text-lg font-bold text-[var(--ink-navy)]"
                >
                  Home
                </Link>

                {/* Mobile Products Accordion */}
                <div className="border-b border-[var(--border-hairline)]/60 py-2">
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between py-1 font-display text-lg font-bold text-[var(--ink-navy)]"
                    aria-expanded={mobileProductsOpen}
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--ink-muted)] transition-transform ${
                        mobileProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileProductsOpen && (
                    <div className="mt-2 grid grid-cols-2 gap-2 pb-3">
                      <Link
                        href="/shop"
                        onClick={() => setMobileOpen(false)}
                        className="col-span-2 border border-[var(--border-hairline)] bg-[var(--bg-ice)] px-3 py-2 text-xs font-bold tracking-[0.06em] text-[var(--accent-red)] uppercase"
                      >
                        View All Products →
                      </Link>
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/shop?category=${cat.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="border border-[var(--border-hairline)]/80 bg-white px-3 py-2 text-xs font-medium text-[var(--ink-slate)]"
                        >
                          {cat.shortLabel}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/solutions"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[var(--border-hairline)]/60 py-3 font-display text-lg font-bold text-[var(--ink-navy)]"
                >
                  Solutions
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[var(--border-hairline)]/60 py-3 font-display text-lg font-bold text-[var(--ink-navy)]"
                >
                  About Us
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[var(--border-hairline)]/60 py-3 font-display text-lg font-bold text-[var(--ink-navy)]"
                >
                  Contact
                </Link>

                <div className="pt-4">
                  <a
                    href={buildGeneralWhatsAppUrl("Hardware Inquiry")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-red)] px-5 py-3 text-sm font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Quick Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-[#0A0B0D]/65 px-4 pt-20 backdrop-blur-sm sm:pt-28"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden border border-[var(--border-hairline)] bg-white shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
                <Search className="h-5 w-5 text-[var(--ink-muted)]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search laptops, printers, SKUs, or brands..."
                  className="w-full bg-transparent text-base text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-ice)] hover:text-[var(--ink-navy)]"
                  aria-label="Close search"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Quick Categories */}
              <div className="flex flex-wrap gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/65 px-5 py-3">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1 text-xs font-medium text-[var(--ink-slate)] transition-colors hover:border-[var(--accent-red)] hover:text-[var(--accent-red)]"
                  >
                    {cat.shortLabel}
                  </Link>
                ))}
              </div>

              {/* Results */}
              <div className="max-h-[380px] divide-y divide-[var(--border-hairline)]/70 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="px-6 py-12 text-center">
                    <p className="font-display text-lg font-bold text-[var(--ink-navy)]">
                      No matching hardware found
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      Need a specific model? Ask our team directly on WhatsApp.
                    </p>
                    <a
                      href={buildGeneralWhatsAppUrl(
                        `Sourcing Request: ${query}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent-red)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--accent-red-hover)]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request on WhatsApp
                    </a>
                  </div>
                ) : (
                  searchResults.map((product) => {
                    const stock = getProductStock(product.sku, product.inStock);
                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[var(--bg-ice)]"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <div className="relative h-12 w-16 shrink-0 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-ice)]">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-display text-base font-bold text-[var(--ink-navy)]">
                              {product.name}
                            </p>
                            <p className="flex items-center gap-2 truncate text-xs text-[var(--ink-muted)]">
                              <span>
                                {product.brand} · {product.sku}
                              </span>
                              <span
                                className={`inline-block h-1.5 w-1.5 rounded-full ${
                                  stock.status === "in-stock"
                                    ? "bg-emerald-600"
                                    : stock.status === "low-stock"
                                      ? "bg-amber-500"
                                      : "bg-zinc-400"
                                }`}
                              />
                              <span>{stock.label}</span>
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-display text-sm font-extrabold text-[var(--accent-red)] tabular-nums">
                            {formatPrice(product.price)}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
                        </div>
                      </Link>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
