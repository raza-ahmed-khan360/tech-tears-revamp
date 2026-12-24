import React from "react";
import type { Metadata } from "next";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { ContactPageClient } from "@/components/ContactPageClient";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Contact Us — Tech Tears Ltd.",
  description:
    "Contact Tech Tears Ltd. in Accra, Ghana for live hardware stock checks, corporate VAT Pro-Forma Invoices, and direct WhatsApp sales support.",
};

export default function ContactPage() {
  return (
    <>
      <SeasonalBanner />
      <Navbar />
      <ContactPageClient />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
