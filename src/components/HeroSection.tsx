"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HERO_SLIDES, PRODUCTS, formatPrice } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { MagneticWrap } from "./unlumen-ui/magnetic-button";
import { TextReveal } from "./unlumen-ui/text-reveal";
import { GlowingBadge } from "./unlumen-ui/glowing-badge";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

const SLIDE_INTERVAL_MS = 6500;

const HERO_TRUST_BADGES = [
  {
    icon: ShieldCheck,
    label: "100% Genuine Sealed",
    caption: "Authorized stock",
  },
  {
    icon: Award,
    label: "Official Warranty",
    caption: "Brand-backed cover",
  },
  {
    icon: Truck,
    label: "Same-Day Accra",
    caption: "Ghana-wide dispatch",
  },
  {
    icon: FileCheck2,
    label: "VAT & Pro-Forma",
    caption: "Corporate invoicing",
  },
] as const;

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = HERO_SLIDES[index];
  const spotlightProduct =
    PRODUCTS.find((p) => p.sku === slide.spotlightSku) ?? PRODUCTS[0];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative overflow-x-clip bg-[var(--bg-canvas)] pt-8 pb-16 lg:pt-14 lg:pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left High-Contrast Bold Column */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <div className="flex items-center gap-3">
                  <GlowingBadge variant="neutral">
                    <span className="tabular-nums">
                      0{index + 1} / 0{HERO_SLIDES.length}
                    </span>
                    <span>·</span>
                    <span>{slide.eyebrow}</span>
                  </GlowingBadge>
                </div>

                {/* Thick, Straight, Upright Bold Display Headline (Zero Blue, Zero Italic) */}
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--ink-navy)] sm:text-5xl lg:text-[3.75rem]">
                  <TextReveal text={slide.headline} />
                  <br />
                  <span className="text-[var(--accent-red)]">
                    <TextReveal text={slide.italicWord} staggerDelay={0.06} />
                  </span>
                </h1>

                {/* Ultra-Concise Single-Line Tag */}
                <p className="mt-4 text-sm font-semibold tracking-[0.02em] text-[var(--ink-slate)] sm:text-base">
                  {slide.subline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <MagneticWrap>
                    <Link
                      href={slide.primaryCta.href}
                      className="inline-flex items-center gap-2.5 bg-[var(--accent-red)] px-7 py-3.5 text-sm font-bold tracking-[0.03em] text-white shadow-[0_12px_28px_-10px_rgba(225,29,46,0.55)] transition-all duration-300 hover:bg-[var(--accent-red-hover)]"
                    >
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </MagneticWrap>

                  <MagneticWrap strength={0.22}>
                    <a
                      href={buildGeneralWhatsAppUrl(slide.secondaryCta.topic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-[var(--ink-navy)] bg-white px-6 py-3 text-sm font-bold tracking-[0.02em] text-[var(--ink-navy)] transition-all duration-300 hover:bg-[var(--ink-navy)] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 text-[var(--accent-red)]" />
                      <span>{slide.secondaryCta.label}</span>
                    </a>
                  </MagneticWrap>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Controls with Red Progress Indicator */}
            <div className="mt-9 flex items-center gap-5 border-t border-[var(--border-hairline)] pt-5 lg:mt-10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
                  aria-label="Previous slide"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
                  aria-label="Next slide"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 items-center gap-2.5">
                {HERO_SLIDES.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    className="group relative h-6 flex-1 py-2.5 focus:outline-none"
                    aria-label={`View slide ${i + 1}: ${item.eyebrow}`}
                  >
                    <span className="block h-[3px] w-full overflow-hidden bg-[var(--bg-frost)]">
                      {i === index && (
                        <motion.span
                          key={`progress-${index}-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0 : SLIDE_INTERVAL_MS / 1000,
                            ease: "linear",
                          }}
                          className="block h-full w-full origin-left bg-[var(--accent-red)]"
                        />
                      )}
                      {i < index && (
                        <span className="block h-full w-full bg-[var(--ink-navy)]" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2x2 High-Contrast Red & Grey Trust Badges */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-2.5">
              {HERO_TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-ice)] px-2.5 py-2.5 transition-colors hover:border-[var(--accent-red)]/50 sm:gap-2.5 sm:px-3"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--accent-red)] sm:h-8 sm:w-8">
                      <Icon className="h-3.5 w-3.5 stroke-[1.9] sm:h-4 sm:w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold leading-tight text-[var(--ink-navy)] sm:text-xs">
                        {badge.label}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-[var(--ink-muted)] sm:text-[11px]">
                        {badge.caption}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right High-Impact Visual Hardware Stage */}
          <div className="relative lg:col-span-7">
            {/* Floating IT-Hardware Corner Accents */}
            <FloatingHardwareAccent
              kind="microchip"
              rotate={-10}
              duration={5.8}
              className="absolute -left-5 -top-6 hidden md:block"
            />
            <FloatingHardwareAccent
              kind="usb-c"
              rotate={14}
              duration={6.4}
              delay={0.6}
              className="absolute -right-4 -top-5 hidden sm:block"
            />
            <FloatingHardwareAccent
              kind="wireless"
              rotate={-8}
              duration={6.8}
              delay={1.1}
              className="absolute -right-6 bottom-20 hidden xl:block"
            />

            <div className="relative overflow-hidden border-2 border-[var(--ink-navy)] bg-[var(--bg-ice)] shadow-[0_24px_54px_-24px_rgba(0,0,0,0.22)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slide.image}
                      alt={slide.eyebrow}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Floating Live Deal Spotlight Card with Red Price */}
                <Link
                  href={`/products/${spotlightProduct.slug}`}
                  className="group absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-4 border border-[var(--border-hairline)] bg-white/96 px-4 py-3 shadow-lg backdrop-blur-md transition-all hover:border-[var(--accent-red)] sm:right-auto sm:min-w-[330px]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="bg-[var(--accent-red)] px-1.5 py-0.5 text-[10px] font-extrabold tracking-[0.1em] text-white uppercase">
                        In Showroom
                      </span>
                      <span className="truncate text-[11px] font-semibold text-[var(--ink-muted)] uppercase">
                        {spotlightProduct.brand} · {spotlightProduct.sku}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-display text-sm font-extrabold text-[var(--ink-navy)] group-hover:text-[var(--accent-red)] sm:text-base">
                      {spotlightProduct.name}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <div className="text-right">
                      <p className="font-display text-sm font-extrabold text-[var(--accent-red)] tabular-nums sm:text-base">
                        {formatPrice(spotlightProduct.price)}
                      </p>
                      {spotlightProduct.comparePrice && (
                        <p className="text-[11px] text-[var(--ink-muted)] line-through tabular-nums">
                          {formatPrice(spotlightProduct.comparePrice)}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-[var(--ink-navy)] text-white transition-colors group-hover:bg-[var(--accent-red)]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </div>

              {/* Crisp Dark Charcoal Spec Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-[var(--border-dark)] bg-[#111315] px-5 py-3.5 text-white">
                <p className="truncate text-xs font-semibold tracking-[0.08em] text-neutral-300 uppercase">
                  {slide.specCaption}
                </p>
                <Link
                  href="/#hot-stock"
                  className="shrink-0 text-xs font-extrabold tracking-[0.08em] text-[#FF3347] uppercase transition-colors hover:text-white"
                >
                  Hot Deals ↓
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
