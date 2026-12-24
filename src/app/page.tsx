import React from "react";
import { HomePreloader } from "@/components/HomePreloader";
import { SeasonalBanner } from "@/components/SeasonalBanner";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PartnerStrip } from "@/components/PartnerStrip";
import { DealsAndArrivalsSection } from "@/components/DealsAndArrivalsSection";
import { CategoryStrip } from "@/components/CategoryStrip";
import { FeaturedSection } from "@/components/FeaturedSection";
import { DepartmentShowcases } from "@/components/DepartmentShowcases";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ShowroomTeaserSection } from "@/components/ShowroomTeaserSection";
import { TrustAndInquirySection } from "@/components/TrustAndInquirySection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <HomePreloader />
      <SeasonalBanner />
      <Navbar />
      <main>
        <HeroSection />
        <PartnerStrip />
        <DealsAndArrivalsSection />
        <CategoryStrip />
        <FeaturedSection />
        <DepartmentShowcases />
        <SolutionsSection />
        <ShowroomTeaserSection />
        <TrustAndInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
