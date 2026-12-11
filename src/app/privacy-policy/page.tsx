import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { LegalDocument, type LegalSection } from "@/components/layout/LegalDocument";
import { constructMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and data protection guidelines for Tufael Ahmed Zuarder portfolio website.",
});

const SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        This Privacy Policy explains how information is collected, used, and safeguarded when visiting {SITE_CONFIG.url} or communicating via the contact forms and inquiry channels.
      </p>
    ),
  },
  {
    id: "information-collected",
    title: "Information Collected",
    body: (
      <p>
        When you submit a project inquiry or contact request through the site, the information provided, such as your name, email address, project specifications, and timeline, is collected exclusively to evaluate and respond to your inquiry. No personal data is ever sold, rented, or distributed to third parties for marketing purposes.
      </p>
    ),
  },
  {
    id: "cookies-local-storage",
    title: "Cookies & Local Storage",
    body: (
      <p>
        This site uses local browser storage strictly for functional preferences, such as remembering your dark/light theme setting and preventing the intro preloader from displaying repeatedly during a single session.
      </p>
    ),
  },
  {
    id: "contact-information",
    title: "Contact Information",
    body: (
      <p>
        For questions regarding this policy or to request removal of your communications, contact directly at{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="font-medium text-[#F75B00] hover:underline">
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        title="Privacy"
        highlightText="Policy"
        description="How personal information is handled when you interact with this portfolio."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />

      <LegalDocument sections={SECTIONS} contactEmail={SITE_CONFIG.email} />
    </>
  );
}
