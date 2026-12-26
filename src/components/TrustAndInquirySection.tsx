"use client";

import React, { useState } from "react";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CATEGORIES, SITE_CONFIG, TRUST_STANDARDS } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { GlowCard } from "./smoothui/glow-card";
import { MagneticWrap } from "./unlumen-ui/magnetic-button";
import { FloatingHardwareAccent } from "./FloatingHardwareAccents";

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
    <section className="relative overflow-x-clip bg-[var(--bg-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        {/* 4-Column High-Contrast Trust Standards */}
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
            Why Tech Tears
          </h2>
        </Reveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STANDARDS.map((item) => (
            <StaggerItem key={item.title}>
              <GlowCard className="relative h-full border border-[var(--border-hairline)] bg-white p-6 transition-colors duration-300 hover:border-[var(--accent-red)]">
                {/* Crisp Signal Red Corner Tick */}
                <span className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 border-l-2 border-t-2 border-[var(--accent-red)]" />
                <h3 className="font-display text-lg font-extrabold text-[var(--ink-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-slate)]">
                  {item.caption}
                </p>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Direct Inquiry Band */}
        <Reveal delay={0.08}>
          <div
            id="contact"
            className="relative mt-20 border-2 border-[var(--ink-navy)] bg-[var(--bg-ice)] p-8 sm:p-12 lg:mt-24 lg:p-14"
          >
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
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Direct Contact */}
              <div className="lg:col-span-5">
                <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                  Contact Us
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                  Equip Your Team,
                  <br />
                  <span className="text-[var(--accent-red)]">
                    Zero Friction.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-slate)]">
                  Send your required models straight to our Accra sales desk for
                  live stock and GH₵ pricing.
                </p>

                <div className="mt-7 space-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-sm font-medium text-[var(--ink-slate)]">
                  <p className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                    <span>{SITE_CONFIG.address}</span>
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-[var(--accent-red)] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                    <span>
                      {SITE_CONFIG.phoneDisplay}{" "}
                      <span className="text-xs text-[var(--ink-muted)]">
                        (Primary / WhatsApp)
                      </span>
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.secondaryPhoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-[var(--accent-red)] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                    <span>
                      {SITE_CONFIG.secondaryPhoneDisplay}{" "}
                      <span className="text-xs text-[var(--ink-muted)]">
                        (Secondary)
                      </span>
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.helplineHref}
                    className="flex items-center gap-3 transition-colors hover:text-[var(--accent-red)] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                    <span>
                      {SITE_CONFIG.helplineDisplay}{" "}
                      <span className="text-xs text-[var(--ink-muted)]">
                        (Helpline / Complaints)
                      </span>
                    </span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-[var(--accent-red)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </div>
              </div>

              {/* Right Minimal 3-Field WhatsApp Composer */}
              <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-center space-y-4 lg:col-span-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-bold tracking-[0.12em] text-[var(--ink-navy)] uppercase"
                    >
                      Name / Organization
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kwame Mensah · Meridian Group"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-white px-4 py-3 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-red)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-dept"
                      className="block text-xs font-bold tracking-[0.12em] text-[var(--ink-navy)] uppercase"
                    >
                      Hardware Category
                    </label>
                    <select
                      id="inquiry-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-white px-4 py-3 text-sm text-[var(--ink-navy)] focus:border-[var(--accent-red)] focus:outline-none"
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
                    className="block text-xs font-bold tracking-[0.12em] text-[var(--ink-navy)] uppercase"
                  >
                    What Do You Need?
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={3}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="e.g., 5× HP EliteBook 840 G11 + 1× LaserJet Pro 4103fdw..."
                    className="mt-1.5 w-full resize-none border border-[var(--border-hairline)] bg-white px-4 py-3 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-red)] focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <MagneticWrap>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2.5 bg-[var(--accent-red)] px-8 py-3.5 text-sm font-bold tracking-[0.03em] text-white shadow-[0_12px_28px_-10px_rgba(225,29,46,0.5)] transition-all duration-300 hover:bg-[var(--accent-red-hover)]"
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
