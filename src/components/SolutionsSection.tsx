"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SOLUTIONS } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { EDITORIAL_EASE, Reveal } from "./MotionPrimitives";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

export function SolutionsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 30, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Gentle horizontal drift anchored around the center-right preview lane
    // so the floating image never covers the left title or far-right actions.
    const normalizedX = (relX / rect.width - 0.5) * 44;
    const clampedY = Math.max(85, Math.min(rect.height - 85, relY));

    rawX.set(normalizedX);
    rawY.set(clampedY);
  };

  const handleRowEnter = (
    idx: number,
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    setHoveredIdx(idx);
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relY = e.clientY - rect.top;
    rawY.set(Math.max(85, Math.min(rect.height - 85, relY)));
  };

  const activeSolution = hoveredIdx !== null ? SOLUTIONS[hoveredIdx] : null;

  return (
    <section
      id="solutions"
      className="relative overflow-x-clip bg-[var(--bg-midnight)] py-24 text-[var(--ink-on-dark)] lg:py-32"
    >
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
        <FloatingHardwareAccent
          kind="cctv-lens"
          variant="dark"
          rotate={12}
          duration={6.2}
          className="absolute right-6 -top-8 hidden lg:block xl:right-10"
        />
        <FloatingHardwareAccent
          kind="circuit-node"
          variant="dark"
          rotate={-10}
          duration={6.8}
          delay={0.8}
          className="absolute -left-2 bottom-2 hidden xl:block"
        />
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#FF3347] uppercase">
                Enterprise Scope
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
                Technology Solutions
              </h2>
            </div>

            <div className="max-w-sm space-y-2.5">
              <p className="text-sm text-[var(--ink-on-dark-muted)]">
                Complete hardware setups for offices, schools, and commercial
                sites.
              </p>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.12em] text-[#FF3347] uppercase transition-colors hover:text-white"
              >
                <span>Explore Visual Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Interactive Awwwards-Style Editorial Row List with Desktop Floating Hover Preview */}
        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIdx(null)}
          className="relative mt-12 border-t border-[var(--border-dark)]"
        >
          {/* Floating Studio Image Preview — Laptop & Desktop Only (lg+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
          >
            <AnimatePresence>
              {activeSolution && (
                <motion.div
                  key="solutions-floating-card"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  style={{
                    x: smoothX,
                    y: smoothY,
                  }}
                  className="absolute left-[56%] top-0 -ml-[155px] -mt-[115px] w-[310px] xl:left-[58%] xl:-ml-[170px] xl:-mt-[126px] xl:w-[340px]"
                >
                  <div className="overflow-hidden border border-[#FF3347]/45 bg-[#0A0B0D] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.8)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-midnight-card)]">
                      <AnimatePresence>
                        <motion.div
                          key={activeSolution.number}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={activeSolution.image}
                            alt={activeSolution.title}
                            fill
                            sizes="340px"
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/15 bg-[#0A0B0D] px-4 py-2.5 text-[11px] font-bold tracking-[0.12em] text-neutral-200 uppercase">
                      <span className="truncate">
                        {activeSolution.brands.join(" · ")}
                      </span>
                      <span className="shrink-0 text-[#FF3347] tabular-nums">
                        {activeSolution.number} / 06
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 6 Hairline Editorial Rows */}
          {SOLUTIONS.map((sol, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

            return (
              <div
                key={sol.number}
                onMouseEnter={(e) => handleRowEnter(idx, e)}
                className={`group relative border-b border-[var(--border-dark)] py-6 transition-all duration-300 lg:py-8 ${
                  isDimmed ? "lg:opacity-30" : "opacity-100"
                }`}
              >
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
                  {/* Left: Bold Upright Title + Red Arrow */}
                  <div className="lg:col-span-6">
                    <Link
                      href={`/shop?category=${sol.category}`}
                      className="inline-flex items-baseline gap-3.5 focus:outline-none focus-visible:underline"
                    >
                      <span className="font-display text-xs font-extrabold tracking-[0.18em] text-[#FF3347] tabular-nums lg:hidden">
                        {sol.number}
                      </span>
                      <h3
                        className={`font-display text-2xl font-extrabold tracking-[-0.02em] transition-colors duration-300 sm:text-3xl lg:text-[2rem] xl:text-[2.25rem] ${
                          isHovered ? "text-white" : "text-white/90"
                        }`}
                      >
                        {sol.title}
                      </h3>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 text-[#FF3347] transition-transform duration-300 lg:h-6 lg:w-6 ${
                          isHovered
                            ? "translate-x-1 -translate-y-1 opacity-100"
                            : "opacity-75"
                        }`}
                      />
                    </Link>

                    {/* Mobile / Tablet concise caption */}
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)] lg:hidden">
                      {sol.caption}
                    </p>
                  </div>

                  {/* Center-Right: Desktop Metadata (fades softly underneath floating image on active row) */}
                  <div
                    className={`hidden transition-opacity duration-300 lg:col-span-4 lg:block ${
                      isHovered ? "opacity-25" : "opacity-90"
                    }`}
                  >
                    <p className="text-xs tracking-[0.1em] text-[var(--accent-glacier)]/90 uppercase">
                      {sol.idealFor}
                    </p>
                    <p className="mt-1 line-clamp-1 text-sm text-[var(--ink-on-dark-muted)]">
                      {sol.caption}
                    </p>
                  </div>

                  {/* Far Right: Index + Browse & WhatsApp Actions */}
                  <div className="relative z-30 flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:justify-center lg:gap-2">
                    <span className="hidden font-display text-sm tracking-[0.16em] text-[var(--ink-on-dark-muted)] tabular-nums lg:inline">
                      {sol.number}
                    </span>

                    <div className="flex items-center gap-4">
                      <Link
                        href={`/shop?category=${sol.category}`}
                        className="inline-flex items-center gap-1 text-xs tracking-[0.1em] text-white/85 uppercase transition-colors hover:text-[var(--accent-glacier)]"
                      >
                        <span>Browse</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <a
                        href={buildGeneralWhatsAppUrl(sol.topic)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs tracking-[0.06em] text-[var(--ink-on-dark-muted)] transition-colors hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-glacier)]" />
                        <span>Inquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
