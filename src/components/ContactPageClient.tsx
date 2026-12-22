"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { CATEGORIES, SITE_CONFIG } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function ContactPageClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [department, setDepartment] = useState("Laptops & Workstations");
  const [requirement, setRequirement] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      company.trim() ? `Organization: ${company.trim()}` : null,
      `Department: ${department}`,
      requirement.trim() ? `Requirement: ${requirement.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildGeneralWhatsAppUrl(department, lines);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      {/* Editorial Header Banner */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/70 py-14 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <nav
            className="flex items-center gap-2 text-xs tracking-[0.12em] text-[var(--ink-muted)] uppercase"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--ink-navy)]"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-navy)]">Contact</span>
          </nav>

          <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                Direct Accra Sales Desk
              </p>
              <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink-navy)] sm:text-5xl lg:text-6xl">
                Speak Directly With
                <br />
                <span className="italic text-[var(--accent-cobalt)]">
                  Tech Tears Ltd.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[var(--ink-slate)]">
                Confirm live showroom stock, request a VAT Pro-Forma Invoice, or
                schedule an Accra showroom visit. Message us on WhatsApp, call
                directly, or send your equipment list below.
              </p>
            </div>
          </div>

          {/* 4 Direct Contact Channel Cards */}
          <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem>
              <a
                href={buildGeneralWhatsAppUrl("Direct Sales Inquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-cobalt)]/50 hover:shadow-[0_14px_30px_-22px_rgba(8,21,41,0.22)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--accent-cobalt)] transition-colors group-hover:border-[var(--accent-cobalt)] group-hover:bg-[var(--ink-navy)] group-hover:text-white">
                  <MessageCircle className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    Fastest Response
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-[var(--ink-navy)] group-hover:text-[var(--accent-cobalt)]">
                    WhatsApp Sales Desk
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ink-slate)] tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={SITE_CONFIG.phoneHref}
                className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-cobalt)]/50 hover:shadow-[0_14px_30px_-22px_rgba(8,21,41,0.22)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--accent-cobalt)] transition-colors group-hover:border-[var(--accent-cobalt)] group-hover:bg-[var(--ink-navy)] group-hover:text-white">
                  <Phone className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    Direct Telephone
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-[var(--ink-navy)] group-hover:text-[var(--accent-cobalt)]">
                    Call Sales Office
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ink-slate)] tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-cobalt)]/50 hover:shadow-[0_14px_30px_-22px_rgba(8,21,41,0.22)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--accent-cobalt)] transition-colors group-hover:border-[var(--accent-cobalt)] group-hover:bg-[var(--ink-navy)] group-hover:text-white">
                  <Mail className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    RFQs & Pro-Forma
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-[var(--ink-navy)] group-hover:text-[var(--accent-cobalt)]">
                    Corporate Email
                  </h2>
                  <p className="mt-1.5 truncate text-sm text-[var(--ink-slate)]">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <div className="flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-white p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-ice)] text-[var(--accent-cobalt)]">
                  <MapPin className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                    Walk-In Showroom
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-[var(--ink-navy)]">
                    {SITE_CONFIG.location}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--ink-slate)]">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Main Split: Inquiry Composer + Showroom Hours & Corporate Assurance */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Interactive WhatsApp Composer */}
            <Reveal className="lg:col-span-7">
              <div className="border border-[var(--border-hairline)] bg-white p-8 sm:p-10 lg:p-12">
                <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                  Direct Inquiry Composer
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-[var(--ink-navy)]">
                  Send Your Hardware List
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-slate)]">
                  Fill in the details below and continue straight into WhatsApp
                  with your message pre-formatted for our Accra sales team.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Kwame Mensah"
                        className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/45 px-4 py-3 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-cobalt)] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase"
                      >
                        Company / Institution (Optional)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g., Meridian Group Ghana"
                        className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/45 px-4 py-3 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-cobalt)] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-dept"
                      className="block text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase"
                    >
                      Hardware Category or Inquiry Type
                    </label>
                    <select
                      id="contact-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-ice)]/45 px-4 py-3 text-sm text-[var(--ink-navy)] focus:border-[var(--accent-cobalt)] focus:bg-white focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.label}>
                          {cat.label}
                        </option>
                      ))}
                      <option value="Enterprise IT Solutions & Office Fit-Out">
                        Enterprise IT Solutions & Office Fit-Out
                      </option>
                      <option value="Bulk Corporate Procurement / Pro-Forma">
                        Bulk Corporate Procurement / Pro-Forma
                      </option>
                      <option value="Warranty, Support & Returns">
                        Warranty, Support & Returns
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-requirement"
                      className="block text-xs tracking-[0.14em] text-[var(--ink-muted)] uppercase"
                    >
                      Models, Quantities & Delivery Location
                    </label>
                    <textarea
                      id="contact-requirement"
                      rows={4}
                      value={requirement}
                      onChange={(e) => setRequirement(e.target.value)}
                      placeholder="e.g., 5× HP EliteBook 840 G11, 1× HP LaserJet Pro 4103fdw, delivery to Airport Residential Area, Accra..."
                      className="mt-2 w-full resize-none border border-[var(--border-hairline)] bg-[var(--bg-ice)]/45 px-4 py-3 text-sm text-[var(--ink-navy)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-cobalt)] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--ink-navy)] px-8 py-3.5 text-sm tracking-[0.03em] text-white transition-all duration-300 hover:bg-[var(--accent-cobalt)]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Continue on WhatsApp</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>

            {/* Right: Showroom Hours & Procurement Info */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-8">
                <div className="border border-[var(--border-dark)] bg-[var(--bg-midnight)] p-8 text-[var(--ink-on-dark)] sm:p-10">
                  <p className="text-xs tracking-[0.2em] text-[var(--accent-glacier)] uppercase">
                    Showroom Hours
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-medium text-white">
                    Visit Us in Accra
                  </h2>

                  <div className="mt-6 space-y-4 border-y border-[var(--border-dark)] py-6 text-sm text-[var(--ink-on-dark-muted)]">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                      <span>{SITE_CONFIG.address}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                      <div>
                        <p>{SITE_CONFIG.hours.weekdays}</p>
                        <p className="mt-1">{SITE_CONFIG.hours.saturday}</p>
                        <p className="mt-1 text-xs text-[var(--ink-on-dark-muted)]/75">
                          Sunday · Closed (WhatsApp inquiries answered Monday)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 text-xs text-[var(--ink-on-dark-muted)]">
                    <p className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                      <span>Factory-sealed authorized hardware & warranties</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Truck className="h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                      <span>Same-day Greater Accra dispatch & Ghana-wide delivery</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                      <span>Official VAT & corporate Pro-Forma invoices</span>
                    </p>
                  </div>
                </div>

                {/* Quick Navigation Card */}
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-ice)]/65 p-7">
                  <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                    Helpful Links
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <Link
                      href="/shop"
                      className="flex items-center justify-between border border-[var(--border-hairline)] bg-white px-4 py-3 text-[var(--ink-navy)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <span>Products</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/solutions"
                      className="flex items-center justify-between border border-[var(--border-hairline)] bg-white px-4 py-3 text-[var(--ink-navy)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <span>Solutions</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/about"
                      className="flex items-center justify-between border border-[var(--border-hairline)] bg-white px-4 py-3 text-[var(--ink-navy)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <span>About Us</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/returns"
                      className="flex items-center justify-between border border-[var(--border-hairline)] bg-white px-4 py-3 text-[var(--ink-navy)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <span>Returns Policy</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
