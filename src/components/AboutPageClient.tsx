"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  ABOUT_CONFIG,
  PARTNER_BRANDS,
  SITE_CONFIG,
  TRUST_STANDARDS,
} from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { PartnerBrandLogo } from "./PartnerBrandLogos";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function AboutPageClient() {
  const { showroomPhotos, director } = ABOUT_CONFIG;

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      {/* Header Banner */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/80 py-14 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <nav
            className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[var(--ink-navy)]"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--accent-red)]">About Us</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                {ABOUT_CONFIG.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--ink-navy)] sm:text-5xl lg:text-6xl">
                {ABOUT_CONFIG.headline}
                <br />
                <span className="text-[var(--accent-red)]">
                  {ABOUT_CONFIG.italicWord}
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[var(--ink-slate)]">
                {ABOUT_CONFIG.intro}
              </p>
            </div>
          </div>

          {/* 4-Column Architectural Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] lg:grid-cols-4">
            {ABOUT_CONFIG.metrics.map((metric) => (
              <div key={metric.label} className="bg-white p-6 sm:p-7">
                <p className="font-display text-2xl font-extrabold text-[var(--accent-red)] sm:text-3xl tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Showroom Photography Grid */}
      <section className="py-18 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                  Who We Are
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                  {ABOUT_CONFIG.storyHeadline}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[var(--ink-slate)] lg:col-span-7">
                {ABOUT_CONFIG.storyParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 4-Slot Showroom Gallery (Interior, Shelves, Overhead Board, Standing Board) */}
          <div className="mt-18">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                    Inside Tech Tears
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)]">
                    Our Accra Showroom & Presence
                  </h2>
                </div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-12">
              {showroomPhotos.map((slot, idx) => {
                const isWide = idx === 0 || idx === 3;
                return (
                  <StaggerItem
                    key={slot.id}
                    className={isWide ? "md:col-span-7" : "md:col-span-5"}
                  >
                    <article className="group flex h-full flex-col border border-[var(--border-hairline)] bg-white">
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]">
                        {slot.image ? (
                          <Image
                            src={slot.image}
                            alt={slot.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 55vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] p-8 text-center">
                            {/* Architectural framing brackets */}
                            <span className="pointer-events-none absolute left-5 top-5 h-4 w-4 border-l-2 border-t-2 border-[var(--accent-red)]/45" />
                            <span className="pointer-events-none absolute right-5 top-5 h-4 w-4 border-r-2 border-t-2 border-[var(--ink-navy)]/20" />
                            <span className="pointer-events-none absolute bottom-5 left-5 h-4 w-4 border-b-2 border-l-2 border-[var(--ink-navy)]/20" />
                            <span className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 border-b-2 border-r-2 border-[var(--accent-red)]/45" />

                            <div className="inline-flex h-12 w-12 items-center justify-center border border-[var(--border-hairline)] bg-white text-[var(--accent-red)] shadow-sm">
                              <Camera className="h-5 w-5 stroke-[1.75]" />
                            </div>
                            <p className="mt-4 font-display text-lg font-bold text-[var(--ink-navy)]">
                              {slot.title}
                            </p>
                            <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                              Showroom Photography Slot · {slot.recommendedAspect}
                            </p>
                          </div>
                        )}

                        <span className="absolute left-4 top-4 border border-[var(--border-hairline)] bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[var(--ink-navy)] uppercase backdrop-blur-sm">
                          {slot.slotLabel}
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="font-display text-xl font-bold text-[var(--ink-navy)]">
                          {slot.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-slate)]">
                          {slot.caption}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Director / Leadership Spotlight (Pitch Charcoal Band) */}
      <section className="bg-[var(--bg-midnight)] py-20 text-[var(--ink-on-dark)] lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-12 border border-[var(--border-dark)] bg-[var(--bg-midnight-card)]/75 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
              {/* Director Portrait Frame */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/4.5] w-full overflow-hidden border border-[var(--border-dark)] bg-[var(--bg-abyss)]">
                  {director.image ? (
                    <Image
                      src={director.image}
                      alt={director.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1A1D21] to-[#0A0B0D] p-8 text-center">
                      <span className="pointer-events-none absolute left-5 top-5 h-4 w-4 border-l-2 border-t-2 border-[var(--accent-glacier)]/50" />
                      <span className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 border-b-2 border-r-2 border-[var(--accent-glacier)]/50" />

                      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-dark)] bg-[var(--bg-midnight)] text-[var(--accent-glacier)]">
                        <UserRound className="h-7 w-7 stroke-[1.6]" />
                      </div>
                      <p className="mt-5 font-display text-lg font-bold text-white">
                        Director Portrait
                      </p>
                      <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[var(--ink-on-dark-muted)] uppercase">
                        Ready for Leadership Photo
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Director Message & Bio */}
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-[0.2em] text-[var(--accent-glacier)] uppercase">
                  Leadership
                </p>

                <blockquote className="mt-5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  “{director.quote}”
                </blockquote>

                <div className="mt-7 border-t border-[var(--border-dark)] pt-6">
                  <p className="font-display text-xl font-extrabold text-white">
                    {director.name}
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-[0.14em] text-[var(--accent-glacier)] uppercase">
                    {director.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                    {director.bio}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildGeneralWhatsAppUrl(
                      "Corporate Partnership / Director Desk"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-red)] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-red-hover)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Connect on WhatsApp</span>
                  </a>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
                  >
                    <span>Explore Enterprise Solutions</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Standards + Authorized Brands Grid */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-18 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                Our Standards
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)] sm:text-4xl">
                Why Teams Trust Tech Tears Ltd.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STANDARDS.map((item, idx) => (
              <div
                key={item.title}
                className="relative border border-[var(--border-hairline)] bg-white p-7"
              >
                <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[var(--accent-red)]" />
                <span className="font-display text-xs font-bold tracking-[0.16em] text-[var(--accent-red)] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-slate)]">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Full-Color Brand Logo Showcase Grid */}
          <div className="mt-16 border-t border-[var(--border-hairline)] pt-14">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                  Authorized Supply Chain
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)]">
                  Hardware Brands We Stock & Source
                </h3>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink-slate)] transition-colors hover:text-[var(--accent-red)]"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {PARTNER_BRANDS.map((brand) => (
                <Link
                  key={brand}
                  href={`/shop?brand=${encodeURIComponent(brand)}`}
                  aria-label={`Browse ${brand} products`}
                  className="group flex h-24 items-center justify-center bg-white px-5 transition-colors hover:bg-[var(--bg-ice)]/75"
                >
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    <PartnerBrandLogo brand={brand} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Visit Band */}
      <section className="bg-[var(--bg-ice)]/75 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 border border-[var(--border-hairline)] bg-white p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--accent-red)] uppercase">
                Visit or Message Us
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink-navy)]">
                Inspect Hardware In Person in Accra
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-[var(--ink-slate)] sm:grid-cols-2">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                  <span>{SITE_CONFIG.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                  <span>
                    {SITE_CONFIG.hours.weekdays}
                    <br />
                    {SITE_CONFIG.hours.saturday}
                  </span>
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 font-semibold transition-colors hover:text-[var(--ink-navy)] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 font-medium transition-colors hover:text-[var(--ink-navy)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-red)]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={buildGeneralWhatsAppUrl("Showroom Visit & Consultation")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-red)] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-red-hover)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Sales Desk</span>
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)] hover:bg-[var(--bg-ice)]"
              >
                <ShieldCheck className="h-4 w-4 text-[var(--accent-red)]" />
                <span>View Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
