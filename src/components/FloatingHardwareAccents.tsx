"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type HardwareAccentKind =
  | "microchip"
  | "usb-c"
  | "ssd-stick"
  | "wireless"
  | "circuit-node"
  | "cctv-lens"
  | "power-bolt"
  | "shield-verified";

interface FloatingHardwareAccentProps {
  kind: HardwareAccentKind;
  variant?: "light" | "dark";
  className?: string;
  rotate?: number;
  floatDistance?: number;
  duration?: number;
  delay?: number;
}

function HardwareGlyph({
  kind,
  variant = "light",
}: {
  kind: HardwareAccentKind;
  variant: "light" | "dark";
}) {
  const dark = variant === "dark";
  const ink = dark ? "#FFFFFF" : "#111315";
  const muted = dark ? "#9CA3AF" : "#4B5563";
  const red = dark ? "#FF3347" : "#E11D2E";
  const plate = dark ? "#1C2026" : "#F3F4F6";

  switch (kind) {
    case "microchip":
      return (
        <svg viewBox="0 0 44 44" fill="none" className="h-9 w-9 sm:h-10 sm:w-10">
          {/* Outer Metallic Pins */}
          <g stroke={muted} strokeWidth="2" strokeLinecap="round">
            <path d="M14 4v5M22 4v5M30 4v5" />
            <path d="M14 35v5M22 35v5M30 35v5" />
            <path d="M4 14h5M4 22h5M4 30h5" />
            <path d="M35 14h5M35 22h5M35 30h5" />
          </g>
          {/* Processor Package */}
          <rect
            x="9"
            y="9"
            width="26"
            height="26"
            rx="4"
            fill={plate}
            stroke={ink}
            strokeWidth="2"
          />
          {/* Silicon Core Die */}
          <rect x="16" y="16" width="12" height="12" rx="2" fill={red} />
          <circle cx="22" cy="22" r="2.2" fill="#FFFFFF" />
          {/* Orientation Dot */}
          <circle cx="13" cy="13" r="1.2" fill={ink} />
        </svg>
      );

    case "usb-c":
      return (
        <svg viewBox="0 0 54 32" fill="none" className="h-7 w-12 sm:h-8 sm:w-13">
          {/* Cable Tail */}
          <path
            d="M3 16h9"
            stroke={muted}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Stress Relief Collar (Red) */}
          <rect x="11" y="11" width="6" height="10" rx="1.5" fill={red} />
          {/* Plug Housing */}
          <rect
            x="17"
            y="8"
            width="20"
            height="16"
            rx="3"
            fill={ink}
          />
          {/* Speed Bolt Accent */}
          <path
            d="M27.5 11.5L24.5 16.5h3l-1 4 3.5-5.2h-3l.5-3.8z"
            fill="#FFFFFF"
          />
          {/* Steel USB-C Connector Tip */}
          <rect
            x="37"
            y="10.5"
            width="13"
            height="11"
            rx="2"
            fill={plate}
            stroke={ink}
            strokeWidth="1.8"
          />
          <line
            x1="41"
            y1="14"
            x2="46"
            y2="14"
            stroke={muted}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="41"
            y1="18"
            x2="46"
            y2="18"
            stroke={muted}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ssd-stick":
      return (
        <svg viewBox="0 0 56 28" fill="none" className="h-7 w-13 sm:h-7 sm:w-14">
          {/* NVMe PCB Body */}
          <rect
            x="4"
            y="5"
            width="42"
            height="18"
            rx="2.5"
            fill={ink}
          />
          {/* Red Racing Label Stripe */}
          <rect x="8" y="8" width="16" height="12" rx="1" fill={red} />
          <line
            x1="11"
            y1="12"
            x2="21"
            y2="12"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="11"
            y1="16"
            x2="18"
            y2="16"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* NAND Flash Chips */}
          <rect x="27" y="8.5" width="7" height="11" rx="1" fill="#2E343E" />
          <rect x="36" y="8.5" width="6.5" height="11" rx="1" fill="#2E343E" />
          {/* M.2 Edge Connector Pins */}
          <rect
            x="46"
            y="7.5"
            width="6"
            height="13"
            rx="1"
            fill={plate}
            stroke={ink}
            strokeWidth="1.5"
          />
          <path
            d="M48 10h2.5M48 13.5h2.5M48 17h2.5"
            stroke={red}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "wireless":
      return (
        <svg viewBox="0 0 42 42" fill="none" className="h-8 w-8 sm:h-9 sm:w-9">
          {/* Outer Wave */}
          <path
            d="M7 17.5C14.8 10.2 27.2 10.2 35 17.5"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Middle Wave (Signal Red) */}
          <path
            d="M12 22.8C17 18.2 25 18.2 30 22.8"
            stroke={red}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Inner Wave */}
          <path
            d="M16.8 27.6C19.2 25.4 22.8 25.4 25.2 27.6"
            stroke={ink}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Core Signal Node */}
          <circle cx="21" cy="32.5" r="3" fill={red} />
        </svg>
      );

    case "circuit-node":
      return (
        <svg viewBox="0 0 46 42" fill="none" className="h-8 w-9 sm:h-9 sm:w-10">
          {/* Tech Tears Inspired PCB Traces */}
          <path
            d="M8 10h16l5 6h9"
            stroke={red}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 21h22"
            stroke={ink}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M8 32h13l5-5h11"
            stroke={red}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="10" r="3" fill={red} />
          <circle cx="38" cy="16" r="2.8" fill={plate} stroke={red} strokeWidth="2" />
          <circle cx="12" cy="21" r="2.8" fill={ink} />
          <circle cx="34" cy="21" r="2.8" fill={plate} stroke={ink} strokeWidth="2" />
          <circle cx="8" cy="32" r="3" fill={red} />
          <circle cx="37" cy="27" r="2.5" fill={red} />
        </svg>
      );

    case "cctv-lens":
      return (
        <svg viewBox="0 0 44 44" fill="none" className="h-9 w-9 sm:h-10 sm:w-10">
          {/* Outer Dome Housing */}
          <circle
            cx="22"
            cy="22"
            r="16"
            fill={plate}
            stroke={ink}
            strokeWidth="2.2"
          />
          {/* Precision Lens Ring */}
          <circle cx="22" cy="22" r="9.5" fill={ink} />
          {/* Optical Glass Reflection */}
          <circle cx="22" cy="22" r="5" fill="#2A3039" stroke={muted} strokeWidth="1.2" />
          <circle cx="19.8" cy="19.8" r="1.6" fill="#FFFFFF" opacity="0.9" />
          {/* Active Recording LED */}
          <circle cx="32" cy="13" r="2.6" fill={red} />
        </svg>
      );

    case "power-bolt":
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8 sm:h-9 sm:w-9">
          {/* Surge Ring */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill={plate}
            stroke={ink}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          {/* High-Contrast Red Lightning Bolt */}
          <path
            d="M22.2 8.5L12.5 21.5h7l-1.8 10 9.8-13h-7l1.7-10z"
            fill={red}
          />
        </svg>
      );

    case "shield-verified":
      return (
        <svg viewBox="0 0 42 44" fill="none" className="h-8 w-8 sm:h-9 sm:w-9">
          <path
            d="M21 5L8 10.2v10.5c0 8.6 5.6 15.8 13 18.3 7.4-2.5 13-9.7 13-18.3V10.2L21 5z"
            fill={ink}
          />
          <path
            d="M21 8.6L11.2 12.5v8.1c0 6.6 4.2 12.1 9.8 14.2 5.6-2.1 9.8-7.6 9.8-14.2v-8.1L21 8.6z"
            fill={red}
          />
          <path
            d="M16 21.5l3.5 3.5 7-7.2"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Tactile floating IT-hardware micro-badge designed to peek cleanly off card corners
 * and section margins (Microchip, USB-C, NVMe SSD, Wi-Fi, Circuit Node, CCTV, UPS Bolt, Shield).
 */
export function FloatingHardwareAccent({
  kind,
  variant = "light",
  className = "",
  rotate = -8,
  floatDistance = 7,
  duration = 5.8,
  delay = 0,
}: FloatingHardwareAccentProps) {
  const reduceMotion = useReducedMotion();
  const dark = variant === "dark";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0, rotate }}
      animate={
        reduceMotion
          ? { y: 0, rotate }
          : {
              y: [0, -floatDistance, 0],
              rotate: [rotate - 2.5, rotate + 2.5, rotate - 2.5],
            }
      }
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`pointer-events-none select-none z-20 ${className}`}
    >
      <div
        className={`relative inline-flex items-center justify-center rounded-xl border p-2 backdrop-blur-md ${
          dark
            ? "border-white/15 bg-[#16191F]/90 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)]"
            : "border-[var(--border-hairline)] bg-white/95 shadow-[0_14px_32px_-12px_rgba(17,19,21,0.28)]"
        }`}
      >
        {/* Tiny Red Hardware Status Dot */}
        <span
          className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ring-2 ${
            dark
              ? "bg-[#FF3347] ring-[#16191F]"
              : "bg-[var(--accent-red)] ring-white"
          }`}
        />
        <HardwareGlyph kind={kind} variant={variant} />
      </div>
    </motion.div>
  );
}
