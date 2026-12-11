import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { LegalDocument, type LegalSection } from "@/components/layout/LegalDocument";
import { constructMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Use",
  description: "Terms and conditions for utilizing the portfolio and code demonstrations of Tufael Ahmed Zuarder.",
});

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    body: (
      <p>
        By accessing and browsing {SITE_CONFIG.name}&apos;s portfolio website ({SITE_CONFIG.url}), you agree to comply with and be bound by these Terms of Use.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <p>
        All branding, design assets, bespoke interactive components, and written copy on this portfolio are the intellectual property of {SITE_CONFIG.name} unless otherwise noted. Client projects displayed under case studies remain the respective copyright of their owners or organizations.
      </p>
    ),
  },
  {
    id: "showcase-demonstrations",
    title: "Showcase & Demonstrations",
    body: (
      <p>
        The mockups, project walkthroughs, and code samples provided on this website are intended for portfolio presentation and technical demonstration purposes.
      </p>
    ),
  },
  {
    id: "inquiries-consultations",
    title: "Inquiries & Consultations",
    body: (
      <p>
        Reaching out through the contact form does not form a binding service contract until a formal statement of work or development agreement is mutually signed.
      </p>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <>
      <PageBanner
        title="Terms of"
        highlightText="Use"
        description="Guidelines and terms governing the use of this website and showcase projects."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Use", href: "/terms-of-use" },
        ]}
      />

      <LegalDocument sections={SECTIONS} contactEmail={SITE_CONFIG.email} />
    </>
  );
}
