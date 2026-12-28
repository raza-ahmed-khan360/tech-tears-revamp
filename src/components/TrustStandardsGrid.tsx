"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, Globe } from "lucide-react";
import { TRUST_STANDARDS } from "@/data/site";
import { GlowCard } from "./smoothui/glow-card";
import { EDITORIAL_EASE } from "./MotionPrimitives";

function SealedSymbol() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {/* Scalloped Quality Seal Badge */}
      <path
        d="M16 2.6l2.6 2.1 3.3-.4 1.3 3.1 3.1 1.3-.4 3.3 2.1 2.6-2.1 2.6.4 3.3-3.1 1.3-1.3 3.1-3.3-.4L16 29.4l-2.6-2.1-3.3.4-1.3-3.1-3.1-1.3.4-3.3L4 16l2.1-2.6-.4-3.3 3.1-1.3 1.3-3.1 3.3.4L16 2.6z"
        fill="#E11D2E"
      />
      <path
        d="M11.6 16.2l3 3 6-6.2"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppLogoSymbol() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        fill="#25D366"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.38.64 4.61 1.76 6.53L3.2 29l6.68-1.53A12.93 12.93 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
      />
      <path
        fill="#FFFFFF"
        d="M22.42 19.35c-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.25-.74.08-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.65c-.23 0-.6.09-.91.43-.31.34-1.19 1.17-1.19 2.84 0 1.68 1.22 3.3 1.39 3.53.17.23 2.4 3.67 5.82 5.14.81.35 1.45.56 1.94.72.82.26 1.56.22 2.15.13.66-.1 2.01-.82 2.29-1.62.28-.79.28-1.47.2-1.61-.08-.14-.31-.23-.65-.4z"
      />
    </svg>
  );
}

const CARD_VISUALS = [
  {
    key: "sealed",
    badgeBg: "bg-[#FEF2F2] border-[#E11D2E]/20",
    renderIcon: () => <SealedSymbol />,
  },
  {
    key: "whatsapp",
    badgeBg: "bg-[#ECFDF3] border-[#25D366]/25",
    renderIcon: () => <WhatsAppLogoSymbol />,
  },
  {
    key: "global",
    badgeBg: "bg-[#F3F4F6] border-[#111315]/15",
    renderIcon: () => (
      <div className="relative flex items-center justify-center">
        <Globe className="h-6 w-6 stroke-[2] text-[#111315]" />
        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#E11D2E] ring-2 ring-[#F3F4F6]" />
      </div>
    ),
  },
  {
    key: "corporate",
    badgeBg: "bg-[#111315] border-[#111315]",
    renderIcon: () => (
      <Building2 className="h-6 w-6 stroke-[1.9] text-white" />
    ),
  },
] as const;

export function TrustStandardsGrid({ className = "mt-8" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {TRUST_STANDARDS.map((item, idx) => {
        const visual = CARD_VISUALS[idx] ?? CARD_VISUALS[0];

        return (
          <motion.div
            key={item.title}
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, y: 38, scale: 0.96 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: reduceMotion ? 0 : idx * 0.1,
              ease: EDITORIAL_EASE,
            }}
            className="h-full"
          >
            <GlowCard className="group relative flex h-full flex-col overflow-hidden border border-[var(--border-hairline)] bg-white p-6 shadow-[0_10px_28px_-22px_rgba(17,19,21,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent-red)] hover:shadow-[0_22px_40px_-24px_rgba(225,29,46,0.28)]">
              {/* Scroll-Animated Top Signal Red Bar */}
              <motion.span
                aria-hidden="true"
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: reduceMotion ? 0 : 0.15 + idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-[var(--accent-red)]"
              />

              {/* Animated Visual Symbol Tile */}
              <motion.div
                initial={
                  reduceMotion ? { scale: 1 } : { scale: 0.75, rotate: -8 }
                }
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : 0.12 + idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 ${visual.badgeBg}`}
              >
                {visual.renderIcon()}
              </motion.div>

              <h3 className="mt-5 font-display text-lg font-extrabold text-[var(--ink-navy)] transition-colors group-hover:text-[var(--accent-red)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-slate)]">
                {item.caption}
              </p>
            </GlowCard>
          </motion.div>
        );
      })}
    </div>
  );
}
