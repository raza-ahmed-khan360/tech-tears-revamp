"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function ShowroomTeaserSection() {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)] py-18 lg:py-22">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                Real Stock, Real Showroom,{" "}
                <span className="text-[var(--accent-red)]">
                  Direct Support.
                </span>
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-slate)] sm:text-base">
                {ABOUT_CONFIG.intro}
              </p>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 border-2 border-[var(--ink-navy)] bg-white px-6 py-3 text-xs font-extrabold tracking-[0.06em] text-[var(--ink-navy)] uppercase transition-all duration-300 hover:border-[var(--accent-red)] hover:bg-[var(--accent-red)] hover:text-white"
                >
                  <span>Inside Tech Tears</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] lg:col-span-6">
              {ABOUT_CONFIG.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white p-6 transition-colors duration-300 hover:bg-[#FEF2F2]/60 sm:p-8"
                >
                  <p className="font-display text-3xl font-extrabold text-[var(--accent-red)] sm:text-4xl tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-xs font-bold tracking-[0.04em] text-[var(--ink-navy)]">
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
