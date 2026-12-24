"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { PRODUCTS, Product, formatPrice } from "@/data/site";
import { getProductStock } from "@/data/inventory";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./MotionPrimitives";

function ParallaxShowcaseVisual({
  src,
  alt,
  brands,
  title,
  caption,
  ctaLabel,
  ctaHref,
}: {
  src: string;
  alt: string;
  brands: string[];
  title: string;
  caption: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[380px] w-full overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute -inset-y-6 inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/92 via-[#0A0B0D]/38 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <span
              key={brand}
              className="border border-white/25 bg-[#0A0B0D]/60 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-sm"
            >
              {brand}
            </span>
          ))}
        </div>
        <h3 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
          {title}
        </h3>
        <p className="mt-2 max-w-md text-sm text-neutral-300">{caption}</p>
        <Link
          href={ctaHref}
          className="group mt-6 inline-flex items-center gap-2 bg-[var(--accent-red)] px-6 py-2.5 text-xs font-extrabold tracking-[0.08em] text-white uppercase transition-colors hover:bg-white hover:text-[var(--ink-navy)]"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

function SpotlightRow({ product }: { product: Product }) {
  const stock = getProductStock(product.sku, product.inStock);
  const isOutOfStock = stock.status === "out-of-stock";
  const isLowStock = stock.status === "low-stock";

  return (
    <div className="group flex flex-col gap-5 border border-[var(--border-hairline)] bg-white p-5 transition-all duration-300 hover:border-[var(--accent-red)] hover:shadow-[0_14px_30px_-24px_rgba(0,0,0,0.22)] sm:flex-row sm:items-center">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-ice)] sm:aspect-auto sm:h-28 sm:w-36"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 144px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
            <span>
              {product.brand} · {product.sku}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOutOfStock
                    ? "bg-neutral-400"
                    : isLowStock
                      ? "bg-amber-500"
                      : "bg-emerald-600"
                }`}
              />
              <span>{stock.label}</span>
            </span>
          </div>
          <Link href={`/products/${product.slug}`}>
            <h4 className="mt-1 truncate font-display text-lg font-extrabold text-[var(--ink-navy)] transition-colors group-hover:text-[var(--accent-red)]">
              {product.name}
            </h4>
          </Link>
          <p className="mt-1 truncate text-xs font-medium text-[var(--ink-slate)]">
            {product.specLine}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-base font-extrabold text-[var(--accent-red)] tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-xs text-[var(--ink-muted)] line-through tabular-nums">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={buildProductWhatsAppUrl(product, 1, stock.status)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[var(--ink-navy)] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-red)]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{isOutOfStock ? "Restock" : "WhatsApp"}</span>
            </a>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-white"
              aria-label={`Inspect ${product.name}`}
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DepartmentShowcases() {
  const computingPair = PRODUCTS.filter((p) => p.category === "laptops").slice(
    0,
    2
  );
  const printingPair = PRODUCTS.filter((p) => p.category === "printers").slice(
    0,
    2
  );

  return (
    <section className="bg-[var(--bg-canvas)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] space-y-24 px-6 lg:space-y-32 lg:px-12">
        {/* Split Showcase 1 — Computing & Workstations */}
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-midnight)] lg:col-span-6">
              <ParallaxShowcaseVisual
                src="/images/showcase-computing.jpg"
                alt="Computing and Workstations"
                brands={["HP", "Lenovo", "Dell", "Apple"]}
                title="Computing & Workstations"
                caption="Sealed business ultrabooks & corporate office fleets."
                ctaLabel="Explore Laptops"
                ctaHref="/shop?category=laptops"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div>
                <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--accent-red)] uppercase">
                  Department Spotlight · 01
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold text-[var(--ink-navy)]">
                  Executive Laptops
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {computingPair.map((item) => (
                  <SpotlightRow key={item.id} product={item} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Split Showcase 2 — Printing & Office Infrastructure (Reversed) */}
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-6">
              <div>
                <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--accent-red)] uppercase">
                  Department Spotlight · 02
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold text-[var(--ink-navy)]">
                  Office Printing &amp; Imaging
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {printingPair.map((item) => (
                  <SpotlightRow key={item.id} product={item} />
                ))}
              </div>
            </div>

            <div className="order-1 relative overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-midnight)] lg:order-2 lg:col-span-6">
              <ParallaxShowcaseVisual
                src="/images/showcase-printing.jpg"
                alt="Printing and Office Systems"
                brands={["HP", "Canon", "Epson"]}
                title="Printing & Office Fleets"
                caption="High-duty duplex laser MFPs & original consumables."
                ctaLabel="Explore Printers"
                ctaHref="/shop?category=printers"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
