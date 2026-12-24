"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Flame,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PRODUCTS, formatPrice } from "@/data/site";
import { getProductStock } from "@/data/inventory";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { EDITORIAL_EASE, Reveal } from "./MotionPrimitives";
import { GlowingBadge } from "./unlumen-ui/glowing-badge";
import { GlowCard } from "./smoothui/glow-card";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

type StockTab = "new-arrivals" | "sale-items";

export function DealsAndArrivalsSection() {
  const [activeTab, setActiveTab] = useState<StockTab>("sale-items");
  const railRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(() => {
    if (activeTab === "sale-items") {
      return PRODUCTS.filter(
        (p) => p.comparePrice && p.comparePrice > p.price
      );
    }
    return PRODUCTS.filter((p) => p.isNewArrival);
  }, [activeTab]);

  const scrollRail = (dir: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.82, 360);
    rail.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hot-stock"
      className="relative overflow-x-clip border-b border-[var(--border-hairline)] bg-white py-14 lg:py-18"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <GlowingBadge variant="crimson">
                  <span>Showroom Spotlight</span>
                </GlowingBadge>
                <span className="text-xs font-bold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                  Ready in Accra
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                Sale Offers &amp; New Arrived Stock
              </h2>
            </div>

            {/* High-Contrast Switcher + Carousel Arrows */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Toggle Sale Items or New Arrived Stock"
                className="inline-flex border border-[var(--border-hairline)] bg-[var(--bg-ice)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "sale-items"}
                  onClick={() => setActiveTab("sale-items")}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold tracking-[0.06em] uppercase transition-all ${
                    activeTab === "sale-items"
                      ? "bg-[var(--accent-red)] text-white shadow-sm"
                      : "text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  <span>Sale Items</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "new-arrivals"}
                  onClick={() => setActiveTab("new-arrivals")}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold tracking-[0.06em] uppercase transition-all ${
                    activeTab === "new-arrivals"
                      ? "bg-[var(--ink-navy)] text-white shadow-sm"
                      : "text-[var(--ink-slate)] hover:text-[var(--ink-navy)]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>New Arrived Stock</span>
                </button>
              </div>

              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollRail("prev")}
                  aria-label="Scroll items left"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail("next")}
                  aria-label="Scroll items right"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Hardware Slider Rail with Floating Corner Accents */}
        <div className="relative mt-8">
          <FloatingHardwareAccent
            kind="ssd-stick"
            rotate={-12}
            duration={6.6}
            delay={0.4}
            className="absolute -left-7 bottom-14 hidden xl:block"
          />
          <FloatingHardwareAccent
            kind="power-bolt"
            rotate={11}
            duration={5.6}
            className="absolute -right-7 bottom-14 hidden xl:block"
          />
          <motion.div
            key={activeTab}
            ref={railRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {items.map((product) => {
              const stock = getProductStock(product.sku, product.inStock);
              const isOutOfStock = stock.status === "out-of-stock";
              const savings =
                product.comparePrice && product.comparePrice > product.price
                  ? product.comparePrice - product.price
                  : 0;

              return (
                <GlowCard
                  key={product.id}
                  className="w-[285px] shrink-0 snap-start border border-[var(--border-hairline)] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-red)] hover:shadow-[0_18px_38px_-22px_rgba(0,0,0,0.22)] sm:w-[305px]"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="310px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* High-Contrast Red Deal / New Ribbon */}
                    <span
                      className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.1em] text-white uppercase shadow-sm ${
                        savings > 0 ? "bg-[var(--accent-red)]" : "bg-[#111315]"
                      }`}
                    >
                      {savings > 0
                        ? `Save ${formatPrice(savings)}`
                        : "New Arrival"}
                    </span>

                    <span className="absolute right-3 top-3 border border-[var(--border-hairline)] bg-white/95 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-[var(--ink-navy)] uppercase">
                      {stock.label}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      <span>{product.brand}</span>
                      <span className="tabular-nums">{product.sku}</span>
                    </div>

                    <Link href={`/products/${product.slug}`} className="mt-1.5">
                      <h3 className="line-clamp-1 font-display text-lg font-extrabold text-[var(--ink-navy)] transition-colors hover:text-[var(--accent-red)]">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-1 line-clamp-1 text-xs text-[var(--ink-slate)]">
                      {product.specLine}
                    </p>

                    {/* Bold Signal Red Price + Quick WhatsApp CTA */}
                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline gap-2 border-t border-[var(--border-hairline)]/80 pt-3">
                        <span className="font-display text-lg font-extrabold text-[var(--accent-red)] tabular-nums">
                          {formatPrice(product.price)}
                        </span>
                        {product.comparePrice && (
                          <span className="text-xs font-medium text-[var(--ink-muted)] line-through tabular-nums">
                            {formatPrice(product.comparePrice)}
                          </span>
                        )}
                      </div>

                      <div className="mt-3.5 flex items-center gap-2">
                        <a
                          href={buildProductWhatsAppUrl(
                            product,
                            1,
                            stock.status
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[var(--ink-navy)] px-3.5 py-2.5 text-xs font-bold tracking-[0.03em] text-white transition-colors hover:bg-[var(--accent-red)]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>
                            {isOutOfStock ? "Check Restock" : "Inquire Now"}
                          </span>
                        </a>

                        <Link
                          href={`/products/${product.slug}`}
                          aria-label={`View ${product.name}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
