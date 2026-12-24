"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl("Quick Hardware Inquiry")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tech Tears Ltd. on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111315] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E11D2E]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF3347] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E11D2E]" />
      </span>
      <MessageCircle className="h-4 w-4" />
      <span className="hidden pr-1 sm:inline">Inquire on WhatsApp</span>
    </a>
  );
}
