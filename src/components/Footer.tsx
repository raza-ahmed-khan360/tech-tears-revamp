import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CATEGORIES, SITE_CONFIG, SOLUTIONS } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-dark)] bg-[var(--bg-abyss)] text-[var(--ink-on-dark)]">
      <div className="mx-auto max-w-[1320px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Tech Tears Ltd. Home">
              <BrandLogo variant="dark" className="h-12 w-auto" />
            </Link>
            <p className="mt-5 font-display text-sm font-extrabold tracking-[0.04em] text-white uppercase">
              {SITE_CONFIG.slogan}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              Authorized IT hardware and technology solutions in East Legon,
              Accra.
            </p>
            <div className="mt-7">
              <a
                href={buildGeneralWhatsAppUrl("General Sales Inquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-red)] px-5 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--accent-red-hover)]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Sales Desk</span>
              </a>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-extrabold tracking-[0.12em] text-white uppercase">
              Products
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-white"
                >
                  All Products
                </Link>
              </li>
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {cat.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Solutions */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-extrabold tracking-[0.12em] text-white uppercase">
              Company & Solutions
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Tech Tears Ltd.
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="transition-colors hover:text-white"
                >
                  Enterprise Solutions
                </Link>
              </li>
              {SOLUTIONS.slice(0, 4).map((sol) => (
                <li key={sol.number}>
                  <Link
                    href={`/shop?category=${sol.category}`}
                    className="transition-colors hover:text-white"
                  >
                    {sol.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-extrabold tracking-[0.12em] text-white uppercase">
              Contact &amp; Hours
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                      Primary / WhatsApp
                    </span>
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                      Secondary
                    </span>
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.helplineHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                  <span>
                    <span className="block text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                      Helpline / Complaints
                    </span>
                    {SITE_CONFIG.helplineDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent-glacier)]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-[var(--border-dark)] pt-5 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
              <p>{SITE_CONFIG.hours.weekdays}</p>
              <p className="mt-1">{SITE_CONFIG.hours.saturday}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Hairline */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-dark)] pt-8 text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.name} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/about"
              className="transition-colors hover:text-white"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-white"
            >
              Contact
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/returns"
              className="transition-colors hover:text-white"
            >
              Refund & Return Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
