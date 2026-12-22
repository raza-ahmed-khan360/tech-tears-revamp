"use client";

import React from "react";
import Link from "next/link";
import { PARTNER_BRANDS } from "@/data/site";
import { PartnerBrandLogo } from "./PartnerBrandLogos";

export function PartnerStrip() {
  const repeated = [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <section
      id="brands"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-ice)]/70 py-9"
      aria-label="Authorized hardware partners"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <div className="shrink-0">
            <p className="text-[11px] tracking-[0.2em] text-[var(--ink-muted)] uppercase">
              Authorized Partners
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-slate)]">
              Select a brand to filter catalog
            </p>
          </div>

          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
            <div className="animate-marquee items-center gap-10 sm:gap-14">
              {repeated.map((brand, idx) => (
                <Link
                  key={`${brand}-${idx}`}
                  href={`/shop?brand=${encodeURIComponent(brand)}`}
                  aria-label={`Browse ${brand} hardware`}
                  title={`Browse ${brand} hardware`}
                  className="group inline-flex h-12 shrink-0 items-center justify-center px-2 text-[#334B68] opacity-85 transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--ink-navy)] hover:opacity-100"
                >
                  <PartnerBrandLogo
                    brand={brand}
                    className="h-7 w-auto sm:h-8"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
