import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, Mail, MessageCircle } from "lucide-react";
import { PolicyDocumentData } from "@/data/policies";
import { SITE_CONFIG } from "@/data/site";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface PolicyDocumentProps {
  policy: PolicyDocumentData;
  alternatePolicy: { label: string; href: string };
}

export function PolicyDocument({
  policy,
  alternatePolicy,
}: PolicyDocumentProps) {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      {/* Editorial Header */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-ice)]/70 py-14 lg:py-20">
        <div className="mx-auto max-w-[920px] px-6 lg:px-12">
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
            <span className="text-[var(--ink-navy)]">
              {policy.title} {policy.italicWord.replace(".", "")}
            </span>
          </nav>

          <p className="mt-6 text-xs tracking-[0.18em] text-[var(--accent-cobalt)] uppercase">
            {policy.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.02em] text-[var(--ink-navy)] sm:text-5xl">
            {policy.title}{" "}
            <span className="italic text-[var(--accent-cobalt)]">
              {policy.italicWord}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-slate)]">
            {policy.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-white px-3 py-1.5 uppercase tracking-[0.1em]">
              <FileText className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
              Last Updated: {policy.lastUpdated}
            </span>
            <Link
              href={alternatePolicy.href}
              className="inline-flex items-center gap-1.5 text-[var(--accent-cobalt)] transition-colors hover:text-[var(--ink-navy)]"
            >
              <span>Read {alternatePolicy.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Policy Body */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[920px] px-6 lg:px-12">
          {/* Subtle provisional status notice */}
          <div className="mb-12 border-l-2 border-[var(--accent-cobalt)] bg-[var(--bg-ice)]/80 px-5 py-4 text-xs leading-relaxed text-[var(--ink-slate)]">
            <span className="font-semibold text-[var(--ink-navy)]">
              Policy Reference:
            </span>{" "}
            {policy.draftNote}
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {policy.sections.map((section) => (
              <section key={section.number} className="py-9 first:pt-8 last:pb-8">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <span className="font-display text-xs tracking-[0.18em] text-[var(--accent-cobalt)] tabular-nums">
                      SECTION {section.number}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-[var(--ink-navy)]">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-slate)] md:col-span-8">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {section.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Direct Help Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[var(--border-hairline)] bg-[var(--bg-ice)] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="font-display text-xl font-medium text-[var(--ink-navy)]">
                Questions about this policy?
              </p>
              <p className="mt-1 text-sm text-[var(--ink-slate)]">
                Reach our Accra sales desk directly for invoice, warranty, or
                return assistance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppUrl(
                  `${policy.title} ${policy.italicWord.replace(".", "")} Inquiry`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-navy)] px-6 py-3 text-xs text-white transition-colors hover:bg-[var(--accent-cobalt)]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white px-5 py-3 text-xs text-[var(--ink-navy)] transition-colors hover:border-[var(--ink-navy)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
