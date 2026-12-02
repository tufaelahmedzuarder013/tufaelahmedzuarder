import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/features/home/components/HeroSection";
import { MetricsTicker } from "@/features/home/components/MetricsTicker";
import { HomeAboutTeaser } from "@/features/home/components/HomeAboutTeaser";
import { ServicesOverview } from "@/features/home/components/ServicesOverview";
import { MissionVisionSection } from "@/features/home/components/MissionVisionSection";

const FeaturedWork = dynamic(() =>
  import("@/features/home/components/FeaturedWork").then((m) => m.FeaturedWork)
);
const ProcessBlueprintSection = dynamic(() =>
  import("@/features/home/components/ProcessBlueprintSection").then(
    (m) => m.ProcessBlueprintSection
  )
);
const ClientReviews = dynamic(() =>
  import("@/features/home/components/ClientReviews").then((m) => m.ClientReviews)
);
const CtaBanner = dynamic(() =>
  import("@/features/home/components/CtaBanner").then((m) => m.CtaBanner)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsTicker />
      <HomeAboutTeaser />
      <ServicesOverview />
      <MissionVisionSection />
      <FeaturedWork />
      <ProcessBlueprintSection />
      <ClientReviews />
      <CtaBanner />
    </>
  );
}
