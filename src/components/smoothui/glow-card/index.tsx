"use client";

import React, { useCallback, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
  radius?: number;
}

/**
 * SmoothUI-style GPU-accelerated cursor-tracking spotlight border & surface glow card.
 * Respects prefers-reduced-motion and uses zero React state re-renders during pointer movement.
 */
export function GlowCard({
  children,
  className,
  glowColor = "rgba(225, 29, 46, 0.16)",
  radius = 300,
  ...props
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduceMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
    },
    [reduceMotion]
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn("group/glow relative overflow-hidden", className)}
      {...props}
    >
      {!reduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
          style={{
            background: `radial-gradient(${radius}px circle at var(--glow-x, 50%) var(--glow-y, 50%), ${glowColor}, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
