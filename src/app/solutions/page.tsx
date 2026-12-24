import React from "react";
import type { Metadata } from "next";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { SolutionsPageClient } from "@/components/SolutionsPageClient";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Enterprise IT Solutions — Tech Tears Ltd.",
  description:
    "Turnkey office hardware deployment, managed laser printing, gigabit PoE+ networking, IP CCTV, boardroom displays, and APC UPS power across Ghana.",
};

export default function SolutionsPage() {
  return (
    <>
      <SeasonalBanner />
      <Navbar />
      <SolutionsPageClient />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
