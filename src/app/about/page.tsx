import React from "react";
import type { Metadata } from "next";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { AboutPageClient } from "@/components/AboutPageClient";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "About Us — Tech Tears Ltd.",
  description:
    "Learn about Tech Tears Ltd., our Accra IT hardware showroom, authorized brand partners, leadership, and corporate procurement standards.",
};

export default function AboutPage() {
  return (
    <>
      <SeasonalBanner />
      <Navbar />
      <AboutPageClient />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
