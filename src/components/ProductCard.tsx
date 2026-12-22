"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Product, formatPrice } from "@/data/site";
import { getProductStock } from "@/data/inventory";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const stock = getProductStock(product.sku, product.inStock);
  const isOutOfStock = stock.status === "out-of-stock";
  const isLowStock = stock.status === "low-stock";
  const secondaryImage =
    product.gallery.length > 1 && product.gallery[1] !== product.image
      ? product.gallery[1]
      : null;

  return (
    <article className="group flex h-full flex-col border border-[var(--border-hairline)] bg-white transition-all duration-500 hover:-translate-y-0.5 hover:border-[var(--ink-navy)]/30 hover:shadow-[0_20px_44px_-24px_rgba(8,21,41,0.2)]">
      {/* Studio Image Stage with Restrained Multi-Angle Hover Crossfade */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)]/80 bg-[var(--bg-ice)]"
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
          <span className="absolute left-3.5 top-3.5 border border-[var(--border-hairline)] bg-white/95 px-2.5 py-1 text-[10px] tracking-[0.12em] text-[var(--ink-navy)] uppercase backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* 3-State Stock Status Pill */}
        <span
          className={`absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] tracking-[0.1em] uppercase backdrop-blur-sm ${
            isOutOfStock
              ? "border-slate-300 bg-slate-100/95 text-slate-600"
              : isLowStock
                ? "border-amber-200 bg-amber-50/95 text-amber-900"
                : "border-[var(--border-hairline)] bg-white/95 text-[var(--ink-slate)]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isOutOfStock
                ? "bg-slate-400"
                : isLowStock
                  ? "bg-amber-500"
                  : "bg-[var(--accent-cobalt)]"
            }`}
          />
          <span>{stock.label}</span>
        </span>
      </Link>

      {/* Clean Editorial Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
          <span>{product.brand}</span>
          <span className="tabular-nums">{product.sku}</span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-2 block">
          <h3 className="font-display text-xl font-medium leading-snug text-[var(--ink-navy)] transition-colors group-hover:text-[var(--accent-cobalt)]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-1 text-sm text-[var(--ink-slate)]">
          {product.specLine}
        </p>

        {/* Bottom Price + Direct WhatsApp Inquiry */}
        <div className="mt-auto pt-6">
          <div className="flex items-baseline justify-between gap-2 border-t border-[var(--border-hairline)]/80 pt-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-semibold text-[var(--ink-navy)] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="text-xs text-[var(--ink-muted)] line-through tabular-nums">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>
            {stock.note && (
              <span className="truncate text-[11px] text-[var(--ink-muted)]">
                {isLowStock ? stock.note : "Pre-order"}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={buildProductWhatsAppUrl(product, 1, stock.status)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs tracking-[0.04em] transition-all duration-300 ${
                isOutOfStock
                  ? "border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] hover:border-[var(--ink-navy)]"
                  : "bg-[var(--ink-navy)] text-white hover:bg-[var(--accent-cobalt)]"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>
                {isOutOfStock ? "Check Restock" : "Inquire on WhatsApp"}
              </span>
            </a>

            <Link
              href={`/products/${product.slug}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
              aria-label={`View ${product.name} details`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
