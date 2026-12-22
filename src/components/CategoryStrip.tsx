"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Laptop,
  Monitor,
  Mouse,
  Network,
  Printer,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { CATEGORIES, CategoryId, CategoryItem } from "@/data/site";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const ICON_MAP: Record<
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

/**
 * Architectural 12-column asymmetric Bento Grid layout for all 7 departments (zero empty gaps):
 * - Rows 1–2 Left: Laptops (col-span-5, row-span-2)
 * - Row 1 Right:   Printers (col-span-4) + Displays (col-span-3)
 * - Row 2 Right:   Networking (col-span-3) + Security (col-span-4)
 * - Row 3 Full:    UPS Power (col-span-6) + Accessories (col-span-6)
 */
const BENTO_SPAN_MAP: Record<
  CategoryId,
  { span: string; minHeight: string; sizes: string; featured?: boolean }
> = {
  laptops: {
    span: "sm:col-span-2 lg:col-span-5 lg:row-span-2",
    minHeight: "min-h-[300px] lg:min-h-[476px]",
    sizes: "(max-width: 1024px) 100vw, 42vw",
    featured: true,
  },
  printers: {
    span: "lg:col-span-4",
    minHeight: "min-h-[228px]",
    sizes: "(max-width: 1024px) 50vw, 33vw",
  },
  monitors: {
    span: "lg:col-span-3",
    minHeight: "min-h-[228px]",
    sizes: "(max-width: 1024px) 50vw, 25vw",
  },
  networking: {
    span: "lg:col-span-3",
    minHeight: "min-h-[228px]",
    sizes: "(max-width: 1024px) 50vw, 25vw",
  },
  security: {
    span: "lg:col-span-4",
    minHeight: "min-h-[228px]",
    sizes: "(max-width: 1024px) 50vw, 33vw",
  },
  power: {
    span: "lg:col-span-6",
    minHeight: "min-h-[224px]",
    sizes: "(max-width: 1024px) 100vw, 50vw",
  },
  accessories: {
    span: "lg:col-span-6",
    minHeight: "min-h-[224px]",
    sizes: "(max-width: 1024px) 100vw, 50vw",
  },
};

export function CategoryStrip() {
  return (
    <section className="bg-[var(--bg-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                Departments
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.015em] text-[var(--ink-navy)] sm:text-4xl">
                Browse by Category
              </h2>
            </div>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-sm text-[var(--ink-slate)] transition-colors hover:text-[var(--accent-cobalt)]"
            >
              <span>View all hardware</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            const layout = BENTO_SPAN_MAP[category.id];
            const num = `0${idx + 1}`;

            return (
              <StaggerItem key={category.id} className={layout.span}>
                <Link
                  href={`/shop?category=${category.id}`}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-ice)] transition-all duration-500 hover:border-[var(--ink-navy)]/40 hover:shadow-[0_22px_48px_-26px_rgba(8,21,41,0.38)] ${layout.minHeight}`}
                >
                  {/* Full-bleed Cool-Lit Studio Hardware Photograph */}
                  <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    sizes={layout.sizes}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Architectural Midnight Navy Editorial Vignette */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      layout.featured
                        ? "bg-gradient-to-t from-[#040B16]/94 via-[#040B16]/48 to-[#040B16]/10 group-hover:via-[#040B16]/55"
                        : "bg-gradient-to-t from-[#040B16]/90 via-[#040B16]/32 to-transparent group-hover:via-[#040B16]/42"
                    }`}
                  />

                  {/* Top Row: Frosted Index + Icon Badge */}
                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <span className="inline-flex items-center gap-2 border border-white/25 bg-[#040B16]/45 px-2.5 py-1 text-[11px] tracking-[0.14em] text-white/95 uppercase backdrop-blur-md tabular-nums">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-glacier)] stroke-[1.7]" />
                      <span>{num}</span>
                    </span>

                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#040B16]/40 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[var(--ink-navy)]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Bottom Editorial Title & Metadata */}
                  <div className="relative z-10 p-5 sm:p-6">
                    {layout.featured && (
                      <span className="mb-2.5 inline-block border border-white/15 bg-[#040B16]/55 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-[#7DD3FC] uppercase backdrop-blur-sm">
                        Flagship Department
                      </span>
                    )}
                    <h3
                      className={`font-display font-medium leading-tight text-white transition-colors group-hover:text-[var(--accent-glacier)] ${
                        layout.featured
                          ? "text-3xl sm:text-4xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {layout.featured ? category.label : category.shortLabel}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <p className="text-xs tracking-[0.04em] text-[#C7D7EA] sm:text-sm">
                        {category.countLabel}
                      </p>
                      {layout.featured && (
                        <span className="hidden items-center gap-1.5 text-xs tracking-[0.1em] text-white uppercase sm:inline-flex">
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
