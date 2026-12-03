"use client";

import React, { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import {
  FeaturedTuitionsSection,
  type PlatformStatsData,
} from "@/components/home/FeaturedTuitionsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SubjectsAndTestimonialsSection } from "@/components/home/SubjectsAndTestimonialsSection";
import { PricingSection } from "@/components/home/PricingSection";

export default function HomePage() {
  const [stats, setStats] = useState<PlatformStatsData | undefined>(undefined);

  return (
    <>
      <HeroSection />
      <FeaturedTuitionsSection onStatsLoaded={setStats} />
      <HowItWorksSection />
      <SubjectsAndTestimonialsSection stats={stats} />
      <PricingSection />
    </>
  );
}
