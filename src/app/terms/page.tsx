import React from "react";
import type { Metadata } from "next";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { PolicyDocument } from "@/components/PolicyDocument";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TERMS_POLICY } from "@/data/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions — Tech Tears Ltd.",
  description:
    "Commercial terms, hardware quotations, delivery conditions, and warranty coverage for Tech Tears Ltd. in Ghana.",
};

export default function TermsPage() {
  return (
    <>
      <SeasonalBanner />
      <Navbar />
      <PolicyDocument
        policy={TERMS_POLICY}
        alternatePolicy={{
          label: "Refund & Return Policy",
          href: "/returns",
        }}
      />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
