import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { MetricsTicker } from "@/features/home/components/MetricsTicker";
import { ExperienceShowcase } from "@/features/experience/components/ExperienceShowcase";
import { CtaBanner } from "@/features/home/components/CtaBanner";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Experience & Career Timeline — Tufael Ahmed Zuarder",
  description:
    "Explore Tufael Ahmed Zuarder's 5+ years of full-stack development, SaaS architecture, and UI/UX engineering experience across global projects.",
});

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <PageBanner
        title="My"
        highlightText="Experience"
        description="A closer look at my engineering journey, shipped product domains, and technical stack built over 5+ years."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Experience", href: "/experience" },
        ]}
      />

      <MetricsTicker />

      <ExperienceShowcase />

      <CtaBanner
        title="Looking for an experienced engineering partner?"
        subtitle="Let's discuss your product roadmap and ship something built to scale."
        buttonText="Start a project"
      />
    </div>
  );
}
