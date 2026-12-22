import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Building2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PROCUREMENT_STEPS, SOLUTIONS } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Enterprise IT Solutions — Tech Tears Ltd.",
  description:
    "Turnkey IT hardware provisioning, managed office printing, structured networking, IP CCTV surveillance, boardroom AV, and UPS backup power across Ghana.",
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg-canvas)]">
        {/* Clean Editorial Header */}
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
              <span className="text-[var(--ink-navy)]">Solutions</span>
            </nav>

            <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                  Turnkey Business Infrastructure
                </p>
                <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink-navy)] sm:text-5xl lg:text-6xl">
                  Technology Solutions,
                  <br />
                  <span className="italic text-[var(--accent-cobalt)]">
                    Built for Offices.
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-[var(--ink-slate)]">
                  Beyond individual hardware sales, Tech Tears Ltd. sizes,
                  supplies, and coordinates complete IT environments for
                  businesses, schools, retail locations, and institutions across
                  Ghana.
                </p>
              </div>
            </div>

            {/* 3-Step Procurement Process Strip */}
            <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid-cols-3">
              {PROCUREMENT_STEPS.map((step) => (
                <div key={step.number} className="bg-white p-7">
                  <span className="font-display text-xs tracking-[0.18em] text-[var(--accent-cobalt)] tabular-nums">
                    STEP {step.number}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-medium text-[var(--ink-navy)]">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-slate)]">
                    {step.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed 6-Package Enterprise Breakdown */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
                  Six Core Practice Areas
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-[var(--ink-navy)] sm:text-4xl">
                  What We Supply & Coordinate
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm text-[var(--ink-slate)] transition-colors hover:text-[var(--accent-cobalt)]"
              >
                <span>Browse individual products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {SOLUTIONS.map((sol) => (
                <article
                  key={sol.number}
                  className="group flex flex-col justify-between border border-[var(--border-hairline)] bg-white p-8 transition-all duration-300 hover:border-[var(--ink-navy)]/35 hover:shadow-[0_18px_40px_-28px_rgba(8,21,41,0.22)] lg:p-10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display text-sm tracking-[0.18em] text-[var(--accent-cobalt)] tabular-nums">
                        SOLUTION {sol.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-ice)] px-3 py-1 text-[11px] text-[var(--ink-slate)]">
                        <Building2 className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                        <span>{sol.idealFor}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-medium text-[var(--ink-navy)] sm:text-3xl">
                      {sol.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-slate)]">
                      {sol.caption}
                    </p>

                    {/* Concrete Deliverables */}
                    <ul className="mt-6 space-y-2.5 border-y border-[var(--border-hairline)] py-6">
                      {sol.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink-navy)]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Partner Brands */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                        Brands:
                      </span>
                      {sol.brands.map((brand) => (
                        <Link
                          key={brand}
                          href={`/shop?brand=${encodeURIComponent(brand)}`}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-ice)]/60 px-2.5 py-0.5 text-xs text-[var(--ink-slate)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                        >
                          {brand}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={buildGeneralWhatsAppUrl(
                        `Enterprise Solution Quote: ${sol.topic}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-navy)] px-6 py-3 text-xs tracking-[0.04em] text-white transition-colors hover:bg-[var(--accent-cobalt)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Request Quote on WhatsApp</span>
                    </a>

                    <Link
                      href={`/shop?category=${sol.category}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-5 py-3 text-xs tracking-[0.04em] text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
                    >
                      <span>View Hardware</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Full-Office Consultation Band */}
            <div className="mt-20 flex flex-col items-start justify-between gap-8 border border-[var(--border-dark)] bg-[var(--bg-midnight)] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.2em] text-[var(--accent-glacier)] uppercase">
                  Custom Office Fit-Out
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl">
                  Setting up a new branch, office floor, or school lab?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  Send us your floor headcount or BoQ on WhatsApp. Our Accra
                  team will prepare a consolidated multi-department proposal
                  with corporate pricing and delivery timelines.
                </p>
              </div>

              <a
                href={buildGeneralWhatsAppUrl(
                  "Complete Office IT Fit-Out / BoQ Proposal"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-[var(--ink-navy)] transition-colors hover:bg-[var(--accent-glacier)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Start Project Inquiry</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
