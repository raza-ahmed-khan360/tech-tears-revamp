"use client";

import React, { type HTMLAttributes } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type GlowingBadgeVariant =
  | "crimson"
  | "dark"
  | "neutral"
  | "success"
  | "warning";

export interface GlowingBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: GlowingBadgeVariant;
  pulse?: boolean;
  dot?: boolean;
}

const variantStyles: Record<
  GlowingBadgeVariant,
  { badge: string; glow: string; dot: string }
> = {
  crimson: {
    badge: "bg-[#E11D2E] text-white border border-[#FF4D5E]/40",
    glow: "bg-[#E11D2E]/45",
    dot: "bg-white",
  },
  dark: {
    badge: "bg-[#111315] text-white border border-white/15",
    glow: "bg-black/30",
    dot: "bg-[#FF3347]",
  },
  neutral: {
    badge: "bg-[#F3F4F6] text-[#111315] border border-[#D1D5DB]",
    glow: "bg-neutral-400/20",
    dot: "bg-[#E11D2E]",
  },
  success: {
    badge: "bg-emerald-600 text-white",
    glow: "bg-emerald-500/35",
    dot: "bg-emerald-100",
  },
  warning: {
    badge: "bg-amber-500 text-neutral-950",
    glow: "bg-amber-500/35",
    dot: "bg-neutral-950",
  },
};

export function GlowingBadge({
  variant = "crimson",
  pulse = true,
  dot = true,
  children,
  className,
  ...props
}: GlowingBadgeProps) {
  const styles = variantStyles[variant];

  return (
    <span className="relative inline-flex">
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full opacity-55 blur-md",
          styles.glow
        )}
      />
      <span
        className={cn(
          "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase",
          styles.badge,
          className
        )}
        {...props}
      >
        {dot && (
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            {pulse && (
              <motion.span
                className={cn(
                  "absolute inline-flex h-full w-full rounded-full opacity-75",
                  styles.dot
                )}
                animate={{ scale: [1, 2.4, 1], opacity: [0.8, 0, 0.8] }}
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
            <span
              className={cn(
                "relative inline-flex h-1.5 w-1.5 rounded-full",
                styles.dot
              )}
            />
          </span>
        )}
        {children}
      </span>
    </span>
  );
}
