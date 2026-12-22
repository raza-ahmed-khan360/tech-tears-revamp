"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { ABOUT_CONFIG, SITE_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function ShowroomTeaserSection() {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/60 py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                Our Accra Showroom
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-[-0.015em] text-[var(--ink-navy)] sm:text-4xl">
                Real Stock, Real Showroom,{" "}
                <span className="italic text-[var(--accent-cobalt)]">
                  Direct Accountability.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-slate)]">
                {ABOUT_CONFIG.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                  {SITE_CONFIG.address}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                  Authorized Brand Warranties
                </span>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--ink-navy)] bg-white px-7 py-3 text-sm tracking-[0.03em] text-[var(--ink-navy)] transition-all duration-300 hover:bg-[var(--ink-navy)] hover:text-white"
                >
                  <span>About Tech Tears Ltd.</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] lg:col-span-6">
              {ABOUT_CONFIG.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white p-7 transition-colors duration-300 hover:bg-[var(--bg-ice)]/50 sm:p-8"
                >
                  <p className="font-display text-3xl font-medium text-[var(--ink-navy)] sm:text-4xl tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed tracking-[0.04em] text-[var(--ink-slate)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
