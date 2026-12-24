import React from "react";
import type { Metadata } from "next";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { PolicyDocument } from "@/components/PolicyDocument";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { RETURNS_POLICY } from "@/data/policies";

export const metadata: Metadata = {
  title: "Refund & Return Policy — Tech Tears Ltd.",
  description:
    "Return eligibility, dead-on-arrival replacements, warranty support, and refund guidelines for Tech Tears Ltd.",
};

export default function ReturnsPage() {
  return (
    <>
      <SeasonalBanner />
      <Navbar />
      <PolicyDocument
        policy={RETURNS_POLICY}
        alternatePolicy={{
          label: "Terms & Conditions",
          href: "/terms",
        }}
      />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
