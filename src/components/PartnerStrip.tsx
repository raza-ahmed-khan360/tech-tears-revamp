"use client";

import React from "react";
import Link from "next/link";
import { PARTNER_BRANDS } from "@/data/site";
import { PartnerBrandLogo } from "./PartnerBrandLogos";
import { InfiniteSlider } from "./smoothui/infinite-slider";

export function PartnerStrip() {
  return (
    <section
      id="brands"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-ice)] py-7"
      aria-label="Authorized hardware partners"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
          <div className="flex shrink-0 items-center gap-3">
            <span className="h-7 w-1 bg-[var(--accent-red)]" />
            <div>
              <p className="font-display text-xs font-extrabold tracking-[0.16em] text-[var(--ink-navy)] uppercase">
                Authorized Partners
              </p>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Official Warranty Brands
              </p>
            </div>
          </div>

          <div className="relative min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
            <InfiniteSlider gap={20} speed={68} speedOnHover={18} className="py-1.5">
              {PARTNER_BRANDS.map((brand) => (
                <Link
                  key={brand}
                  href={`/shop?brand=${encodeURIComponent(brand)}`}
                  aria-label={`Browse ${brand} hardware`}
                  title={`Browse ${brand} hardware`}
                  className="group inline-flex h-14 min-w-[144px] shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-white px-6 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-red)]"
                >
                  <PartnerBrandLogo brand={brand} />
                </Link>
              ))}
            </InfiniteSlider>
          </div>
        </div>
      </div>
    </section>
  );
}
