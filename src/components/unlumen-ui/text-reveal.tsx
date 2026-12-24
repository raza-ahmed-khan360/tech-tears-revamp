"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  text: string;
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

/**
 * Unlumen UI word-by-word blur-to-crisp text reveal for upright bold headlines.
 */
export function TextReveal({
  text,
  staggerDelay = 0.045,
  duration = 0.42,
  once = true,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion();

  const words = text
    .split(/\s+/)
    .filter(Boolean)
    .map((w, i, arr) => (i < arr.length - 1 ? `${w}\u00A0` : w));

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={ref} className={cn("inline", className)} aria-label={text}>
      {words.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          initial={{ opacity: 0.12, filter: "blur(7px)", y: 6 }}
          animate={
            isInView
              ? { opacity: 1, filter: "blur(0px)", y: 0 }
              : { opacity: 0.12, filter: "blur(7px)", y: 6 }
          }
          transition={{
            duration,
            delay: i * staggerDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[opacity,filter,transform]"
        >
          {unit}
        </motion.span>
      ))}
    </span>
  );
}
