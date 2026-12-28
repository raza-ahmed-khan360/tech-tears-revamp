"use client";

import React, { useState } from "react";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CATEGORIES, SITE_CONFIG } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./MotionPrimitives";
import { MagneticWrap } from "./unlumen-ui/magnetic-button";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";
import { TrustStandardsGrid } from "./TrustStandardsGrid";

export function TrustAndInquirySection() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Laptops & Workstations");
  const [requirement, setRequirement] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      name.trim() ? `Name / Organization: ${name.trim()}` : null,
      `Department: ${department}`,
      requirement.trim() ? `Requirement: ${requirement.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildGeneralWhatsAppUrl(department, lines);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-x-clip bg-[var(--bg-canvas)] py-20 lg:py-26">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        {/* Visualized & Scroll-Animated 4-Column Trust Standards */}
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
            Why Tech Tears
          </h2>
        </Reveal>

        <TrustStandardsGrid className="mt-8" />

        {/* High-Contrast Concise Split Inquiry Card */}
        <Reveal delay={0.08}>
          <div id="contact" className="relative mt-20 lg:mt-24">
            <FloatingHardwareAccent
              kind="shield-verified"
              rotate={-10}
              duration={6.0}
              className="absolute -left-5 -top-6 hidden sm:block"
            />
            <FloatingHardwareAccent
              kind="circuit-node"
              rotate={12}
              duration={6.6}
              delay={0.7}
              className="absolute -right-5 -top-6 hidden sm:block"
            />

            <div className="grid grid-cols-1 overflow-hidden border border-[var(--border-hairline)] bg-white shadow-[0_28px_64px_-32px_rgba(10,11,13,0.32)] lg:grid-cols-12">
              {/* Left Pitch Charcoal Impact Panel */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-[#111315] p-7 text-white sm:p-10 lg:col-span-5">
                {/* Top Signal Red Accent Line + Subtle Ambient Glow */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[var(--accent-red)]" />
                <span className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[var(--accent-red)]/15 blur-3xl" />

                <div className="relative z-10">
                  <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-4xl">
                    Equip Your Team,
                    <br />
                    <span className="text-[#FF3347]">Zero Friction.</span>
                  </h2>
                  <p className="mt-3 text-sm text-neutral-300">
                    Fast Accra stock checks &amp; corporate GH₵ quotes.
                  </p>
                </div>

                {/* Concise Compact Direct Contact Tiles */}
                <div className="relative z-10 mt-7 space-y-2.5 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3347]" />
                    <span>{SITE_CONFIG.address}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF3347] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF3347]" />
                      <span className="truncate">{SITE_CONFIG.phoneDisplay}</span>
                    </a>
                    <a
                      href={SITE_CONFIG.secondaryPhoneHref}
                      className="flex items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF3347] tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF3347]" />
                      <span className="truncate">
                        {SITE_CONFIG.secondaryPhoneDisplay}
                      </span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-neutral-400">
                    <a
                      href={SITE_CONFIG.helplineHref}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-white tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF3347]" />
                      <span>Helpline: {SITE_CONFIG.helplineDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FF3347]" />
                      <span>{SITE_CONFIG.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Crisp Minimal Inquiry Form */}
              <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-center space-y-4 bg-white p-7 sm:p-10 lg:col-span-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[11px] font-extrabold tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                    >
                      Name / Company
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or business"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/60 px-3.5 py-2.5 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-red)] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-dept"
                      className="block text-[11px] font-extrabold tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                    >
                      Category
                    </label>
                    <select
                      id="inquiry-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/60 px-3.5 py-2.5 text-sm text-[var(--ink-navy)] focus:border-[var(--accent-red)] focus:bg-white focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.label}>
                          {cat.label}
                        </option>
                      ))}
                      <option value="Bulk Corporate Procurement">
                        Bulk Corporate Procurement
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-note"
                    className="block text-[11px] font-extrabold tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                  >
                    Models &amp; Quantity
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={2}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="e.g., 5× HP EliteBook 840 G11 + 1× LaserJet Pro..."
                    className="mt-1.5 w-full resize-none border border-[var(--border-hairline)] bg-[var(--bg-ice)]/60 px-3.5 py-2.5 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-red)] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <MagneticWrap>
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2.5 bg-[var(--accent-red)] px-7 py-3.5 text-sm font-bold tracking-[0.03em] text-white shadow-[0_12px_28px_-10px_rgba(225,29,46,0.5)] transition-all duration-300 hover:bg-[var(--accent-red-hover)] sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Continue on WhatsApp</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </MagneticWrap>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
