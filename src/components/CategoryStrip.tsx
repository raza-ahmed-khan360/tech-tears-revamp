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
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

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
    <section className="relative overflow-x-clip bg-[var(--bg-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                Departments
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                Browse by Category
              </h2>
            </div>

            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[var(--ink-slate)] transition-colors hover:text-[var(--accent-red)]"
            >
              <span>View all hardware</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="relative mt-12">
          <FloatingHardwareAccent
            kind="circuit-node"
            rotate={-9}
            duration={6.2}
            className="absolute -left-6 -bottom-5 hidden xl:block"
          />
          <FloatingHardwareAccent
            kind="wireless"
            rotate={11}
            duration={5.9}
            delay={0.5}
            className="absolute -right-5 -top-7 hidden lg:block"
          />
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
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

                  {/* High-Contrast Pitch Charcoal Vignette */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      layout.featured
                        ? "bg-gradient-to-t from-[#0A0B0D]/94 via-[#0A0B0D]/46 to-[#0A0B0D]/10 group-hover:via-[#0A0B0D]/55"
                        : "bg-gradient-to-t from-[#0A0B0D]/90 via-[#0A0B0D]/32 to-transparent group-hover:via-[#0A0B0D]/42"
                    }`}
                  />

                  {/* Top Row: Index + Icon Badge */}
                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <span className="inline-flex items-center gap-2 border border-white/20 bg-[#0A0B0D]/60 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-md tabular-nums">
                      <Icon className="h-3.5 w-3.5 text-[#FF3347] stroke-[1.9]" />
                      <span>{num}</span>
                    </span>

                    <span className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#0A0B0D]/55 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--accent-red)] group-hover:bg-[var(--accent-red)] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Bottom Bold Straight Title & Metadata */}
                  <div className="relative z-10 p-5 sm:p-6">
                    {layout.featured && (
                      <span className="mb-2.5 inline-block bg-[var(--accent-red)] px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase">
                        Flagship Department
                      </span>
                    )}
                    <h3
                      className={`font-display font-extrabold leading-tight text-white transition-colors group-hover:text-[#FF4D5E] ${
                        layout.featured
                          ? "text-2xl sm:text-4xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {layout.featured ? category.label : category.shortLabel}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-neutral-300 sm:text-sm">
                        {category.countLabel}
                      </p>
                      {layout.featured && (
                        <span className="hidden items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-white uppercase sm:inline-flex">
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
      </div>
    </section>
  );
}
