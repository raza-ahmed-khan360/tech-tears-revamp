"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  MessageCircle,
  Send,
  Truck,
} from "lucide-react";
import { PROCUREMENT_STEPS, SOLUTIONS } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { HoverExpand } from "./smoothui/hover-expand";
import { GlowCard } from "./smoothui/glow-card";
import { PartnerBrandLogo } from "./PartnerBrandLogos";
import { GlowingBadge } from "./unlumen-ui/glowing-badge";
import { MagneticWrap } from "./unlumen-ui/magnetic-button";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

const STEP_ICONS = [Send, FileSpreadsheet, Truck] as const;

export function SolutionsPageClient() {
  const [activePanel, setActivePanel] = useState(0);
  const currentSol = SOLUTIONS[activePanel] ?? SOLUTIONS[0];

  const expandItems = SOLUTIONS.map((sol) => ({
    id: sol.number,
    number: sol.number,
    title: sol.title,
    badge: sol.idealFor,
    description: sol.caption,
    image: sol.image,
  }));

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      {/* Visual Hero + SmoothUI Interactive Expandable Deck */}
      <section className="relative overflow-x-clip border-b border-[var(--border-hairline)] bg-[var(--bg-ice)] py-12 lg:py-18">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <nav
            className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[var(--ink-muted)] uppercase"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--ink-navy)]"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--accent-red)]">Solutions</span>
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <GlowingBadge variant="crimson">
                <span>Enterprise IT Infrastructure</span>
              </GlowingBadge>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--ink-navy)] sm:text-5xl lg:text-6xl">
                Office Hardware,{" "}
                <span className="text-[var(--accent-red)]">
                  Ready to Deploy.
                </span>
              </h1>
            </div>

            <p className="max-w-md text-sm font-medium leading-relaxed text-[var(--ink-slate)] sm:text-base">
              Hover or tap any department below to explore complete hardware
              setups for offices, schools, and commercial sites.
            </p>
          </div>

          {/* SmoothUI Interactive 6-Panel Expanding Studio Gallery */}
          <div className="relative mt-10">
            <FloatingHardwareAccent
              kind="microchip"
              rotate={-11}
              duration={6.0}
              className="absolute -left-7 -bottom-5 hidden xl:block"
            />
            <FloatingHardwareAccent
              kind="cctv-lens"
              rotate={12}
              duration={6.5}
              delay={0.6}
              className="absolute -right-5 -top-6 hidden lg:block"
            />
            <HoverExpand
              items={expandItems}
              activeIndex={activePanel}
              onActiveIndexChange={setActivePanel}
            />

            {/* Active Solution Quick Action Bar */}
            <div className="mt-3 flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-white px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-[var(--accent-red)] px-2 py-0.5 text-xs font-extrabold tracking-[0.1em] text-white tabular-nums">
                  {currentSol.number}
                </span>
                <span className="font-display text-base font-extrabold text-[var(--ink-navy)]">
                  {currentSol.title}
                </span>
                <span className="hidden text-neutral-300 sm:inline">|</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentSol.shortTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-ice)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-slate)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <Link
                  href={`/shop?category=${currentSol.category}`}
                  className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-white px-3.5 py-2 text-xs font-bold text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)]"
                >
                  <span>Browse Units</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildGeneralWhatsAppUrl(
                    `Enterprise Solution Quote: ${currentSol.topic}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[var(--accent-red)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-red-hover)]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Get Quote</span>
                </a>
              </div>
            </div>
          </div>

          {/* Concise 3-Step Visual Procurement Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROCUREMENT_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i] ?? Send;
              return (
                <div
                  key={step.number}
                  className="flex items-start gap-4 border border-[var(--border-hairline)] bg-white p-5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#111315] text-white">
                    <Icon className="h-4 w-4 text-[#FF3347]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold tracking-[0.14em] text-[var(--accent-red)] uppercase tabular-nums">
                      Step {step.number}
                    </p>
                    <h2 className="mt-0.5 font-display text-base font-extrabold text-[var(--ink-navy)]">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-slate)]">
                      {step.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 Visual Photo Solution Cards (Concise Chips + Colored Brand Logos) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--accent-red)] uppercase">
                  Six Practice Areas
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                  Turnkey Hardware Packages
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink-navy)] transition-colors hover:text-[var(--accent-red)]"
              >
                <span>View All Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol) => (
              <StaggerItem key={sol.number}>
                <GlowCard className="h-full border border-[var(--border-hairline)] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-red)] hover:shadow-[0_22px_44px_-24px_rgba(0,0,0,0.22)]">
                  {/* Visual Studio Photo Header */}
                  <Link
                    href={`/shop?category=${sol.category}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]"
                  >
                    <Image
                      src={sol.image}
                      alt={sol.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/75 via-transparent to-transparent" />

                    <span className="absolute left-3.5 top-3.5 bg-[var(--accent-red)] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase tabular-nums">
                      Solution {sol.number}
                    </span>

                    <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      <Building2 className="h-3 w-3 text-[#FF3347]" />
                      <span>{sol.idealFor}</span>
                    </span>
                  </Link>

                  {/* Concise Scannable Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-extrabold text-[var(--ink-navy)]">
                      {sol.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-slate)]">
                      {sol.caption}
                    </p>

                    {/* 3 Crisp Chip Tags instead of long paragraphs */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {sol.shortTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-ice)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-navy)]"
                        >
                          <CheckCircle2 className="h-3 w-3 text-[var(--accent-red)]" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    {/* Full-Color Authorized Brand Logos */}
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)]/80 pt-4">
                      {sol.brands.map((brand) => (
                        <Link
                          key={brand}
                          href={`/shop?brand=${encodeURIComponent(brand)}`}
                          title={`Browse ${brand}`}
                          className="group inline-flex h-7 items-center rounded border border-[var(--border-hairline)]/70 bg-white px-2.5 transition-colors hover:border-[var(--accent-red)]"
                        >
                          <PartnerBrandLogo
                            brand={brand}
                            className="h-4"
                          />
                        </Link>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex items-center gap-2.5 pt-1">
                      <a
                        href={buildGeneralWhatsAppUrl(
                          `Enterprise Solution Quote: ${sol.topic}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[var(--ink-navy)] px-4 py-2.5 text-xs font-bold tracking-[0.03em] text-white transition-colors hover:bg-[var(--accent-red)]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp Quote</span>
                      </a>

                      <Link
                        href={`/shop?category=${sol.category}`}
                        aria-label={`Browse ${sol.title} hardware`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Compact High-Contrast Corporate CTA Strip */}
          <Reveal delay={0.08}>
            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-l-4 border-[var(--accent-red)] bg-[#111315] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-extrabold tracking-[0.18em] text-[#FF3347] uppercase">
                  Custom Office Fit-Out
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                  Equipping a new branch, office floor, or school lab?
                </h2>
                <p className="mt-1 text-sm text-neutral-300">
                  Send your BoQ or headcount on WhatsApp for corporate VAT
                  pricing.
                </p>
              </div>

              <MagneticWrap>
                <a
                  href={buildGeneralWhatsAppUrl(
                    "Complete Office IT Fit-Out / BoQ Proposal"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 bg-[var(--accent-red)] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-red-hover)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send BoQ on WhatsApp</span>
                </a>
              </MagneticWrap>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
