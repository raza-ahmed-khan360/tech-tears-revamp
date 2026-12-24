"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SEASONAL_CAMPAIGNS, SITE_CONFIG } from "@/data/site";
import { GlowingBadge } from "./unlumen-ui/glowing-badge";

/**
 * 1-Flag Seasonal Theme Ribbon (Christmas / New Year).
 * Controlled via SITE_CONFIG.seasonalTheme ("none" | "christmas" | "new-year") in src/data/site.ts.
 */
export function SeasonalBanner() {
  const theme = SITE_CONFIG.seasonalTheme;
  if (theme === "none") return null;

  const campaign = SEASONAL_CAMPAIGNS[theme];

  return (
    <div className="border-b border-[#272B31] bg-[#0A0B0D] text-white">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-6 py-2.5 text-xs lg:px-12">
        <div className="flex items-center gap-3">
          <GlowingBadge variant="crimson" className="py-0.5 text-[10px]">
            <Sparkles
              className="h-3 w-3"
              style={{ color: campaign.accentGold }}
            />
            <span>{campaign.badge}</span>
          </GlowingBadge>
          <p className="font-medium text-neutral-200">{campaign.headline}</p>
        </div>

        <Link
          href={campaign.ctaHref}
          className="inline-flex items-center gap-1.5 font-bold tracking-[0.06em] text-[#FF3347] uppercase transition-colors hover:text-white"
        >
          <span>{campaign.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
