"use client";

import React, {
  type KeyboardEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface HoverExpandItem {
  id: string;
  number?: string;
  title: string;
  badge?: string;
  description?: string;
  image: string;
  alt?: string;
}

export interface HoverExpandProps {
  items: HoverExpandItem[];
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  expandedFlex?: number;
  collapsedFlex?: number;
  className?: string;
}

const SPRING_EXPAND = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
  mass: 0.7,
};

function subscribeHoverMedia(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getHoverSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getServerHoverSnapshot() {
  return false;
}

/**
 * SmoothUI HoverExpand interactive accordion gallery adapted for Next.js <Image>
 * and React 19 strict hooks rules.
 */
export function HoverExpand({
  items,
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  expandedFlex = 4.2,
  collapsedFlex = 1,
  className,
}: HoverExpandProps) {
  const shouldReduceMotion = useReducedMotion();
  const [internalActive, setInternalActive] = useState(0);
  const isHoverDevice = useSyncExternalStore(
    subscribeHoverMedia,
    getHoverSnapshot,
    getServerHoverSnapshot
  );
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    Math.min(items.length - 1, activeIndexProp ?? internalActive)
  );

  const setActive = (index: number) => {
    if (index === activeIndex || !items[index]) return;
    setInternalActive(index);
    onActiveIndexChange?.(index);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let next: number;
    switch (event.key) {
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      case "ArrowRight":
        next = (index + 1) % items.length;
        break;
      case "ArrowLeft":
        next = (index + items.length - 1) % items.length;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(next);
    panelRefs.current[next]?.focus();
  };

  return (
    <div
      role="group"
      aria-label="Interactive Solutions Visual Gallery"
      className={cn(
        "flex h-[340px] w-full min-w-0 flex-row gap-2.5 sm:h-[400px] lg:h-[430px]",
        className
      )}
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <motion.button
            key={item.id}
            ref={(el) => {
              panelRefs.current[index] = el;
            }}
            type="button"
            initial={false}
            animate={{ flexGrow: isActive ? expandedFlex : collapsedFlex }}
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_EXPAND}
            style={{ flexBasis: 0 }}
            aria-label={item.title}
            aria-pressed={isActive}
            onClick={() => setActive(index)}
            onMouseEnter={() => {
              if (isHoverDevice) setActive(index);
            }}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "group relative min-h-0 min-w-0 flex-1 cursor-pointer overflow-hidden border text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent-red)]",
              isActive
                ? "border-[var(--accent-red)] bg-[#111315]"
                : "border-[var(--border-hairline)] bg-[#181A1F] hover:border-neutral-400"
            )}
          >
            <Image
              src={item.image}
              alt={item.alt ?? item.title}
              fill
              sizes="(max-width: 768px) 60vw, 45vw"
              className={cn(
                "object-cover transition-transform duration-700 ease-out",
                isActive ? "scale-100 opacity-95" : "scale-105 opacity-60 group-hover:opacity-80"
              )}
            />

            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 transition-opacity duration-300",
                isActive
                  ? "bg-gradient-to-t from-[#0A0B0D]/92 via-[#0A0B0D]/35 to-transparent"
                  : "bg-gradient-to-t from-[#0A0B0D]/90 via-[#0A0B0D]/45 to-[#0A0B0D]/20"
              )}
            />

            {/* Top Number Pill */}
            {item.number && (
              <span
                className={cn(
                  "pointer-events-none absolute left-3.5 top-3.5 z-10 inline-flex h-7 min-w-7 items-center justify-center px-2 text-[11px] font-bold tracking-[0.12em] tabular-nums transition-colors",
                  isActive
                    ? "bg-[var(--accent-red)] text-white"
                    : "border border-white/25 bg-black/55 text-white/85 backdrop-blur-sm"
                )}
              >
                {item.number}
              </span>
            )}

            {/* Collapsed Vertical Title */}
            <motion.span
              initial={false}
              animate={{ opacity: isActive ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-xs font-bold tracking-[0.1em] text-white/90 uppercase [writing-mode:vertical-rl] sm:block"
            >
              {item.title}
            </motion.span>

            {/* Expanded Content */}
            <motion.div
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                y: shouldReduceMotion || isActive ? 0 : 8,
              }}
              transition={shouldReduceMotion ? { duration: 0 } : SPRING_EXPAND}
              aria-hidden={!isActive}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-5 sm:p-7"
            >
              {item.badge && (
                <span className="w-fit border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md">
                  {item.badge}
                </span>
              )}
              <h3 className="truncate font-display text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                {item.title}
              </h3>
              {item.description && (
                <p className="line-clamp-2 max-w-md text-xs leading-relaxed text-neutral-300 sm:text-sm">
                  {item.description}
                </p>
              )}
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
