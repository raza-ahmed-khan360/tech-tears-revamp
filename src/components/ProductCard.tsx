"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Product, formatPrice } from "@/data/site";
import { getProductStock } from "@/data/inventory";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { GlowCard } from "./smoothui/glow-card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const stock = getProductStock(product.sku, product.inStock);
  const isOutOfStock = stock.status === "out-of-stock";
  const isLowStock = stock.status === "low-stock";
  const isSale =
    Boolean(product.comparePrice && product.comparePrice > product.price) ||
    product.badge === "Sale";
  const secondaryImage =
    product.gallery.length > 1 && product.gallery[1] !== product.image
      ? product.gallery[1]
      : null;

  return (
    <GlowCard className="group flex h-full flex-col border border-[var(--border-hairline)] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-red)] hover:shadow-[0_20px_42px_-24px_rgba(0,0,0,0.22)]">
      {/* Studio Image Stage with Multi-Angle Hover Crossfade */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            isOutOfStock ? "opacity-75 grayscale-[25%]" : ""
          }`}
        />

        {secondaryImage && !isOutOfStock && (
          <Image
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        )}

        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.12em] uppercase ${
              isSale
                ? "bg-[var(--accent-red)] text-white"
                : "border border-[var(--border-hairline)] bg-[#111315] text-white"
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* 3-State Stock Status Pill */}
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase backdrop-blur-sm ${
            isOutOfStock
              ? "border-neutral-300 bg-neutral-100/95 text-neutral-600"
              : isLowStock
                ? "border-amber-300 bg-amber-50/95 text-amber-900"
                : "border-[var(--border-hairline)] bg-white/95 text-[var(--ink-navy)]"
          }`}
        >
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
      </Link>

      {/* High-Contrast Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
          <span>{product.brand}</span>
          <span className="tabular-nums">{product.sku}</span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-extrabold leading-snug text-[var(--ink-navy)] transition-colors group-hover:text-[var(--accent-red)]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-1 text-xs font-medium text-[var(--ink-slate)]">
          {product.specLine}
        </p>

        {/* Bold Signal Red Price + Direct WhatsApp Inquiry */}
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-2 border-t border-[var(--border-hairline)]/80 pt-3.5">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-extrabold text-[var(--accent-red)] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="text-xs font-medium text-[var(--ink-muted)] line-through tabular-nums">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>
            {stock.note && (
              <span className="truncate text-[11px] font-medium text-[var(--ink-muted)]">
                {isLowStock ? stock.note : "Pre-order"}
              </span>
            )}
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <a
              href={buildProductWhatsAppUrl(product, 1, stock.status)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold tracking-[0.03em] transition-all duration-300 ${
                isOutOfStock
                  ? "border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] hover:border-[var(--ink-navy)]"
                  : "bg-[var(--ink-navy)] text-white hover:bg-[var(--accent-red)]"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>
                {isOutOfStock ? "Check Restock" : "Inquire on WhatsApp"}
              </span>
            </a>

            <Link
              href={`/products/${product.slug}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-white"
              aria-label={`View ${product.name} details`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
