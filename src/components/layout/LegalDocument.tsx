import React from "react";
import { Container } from "./Container";
import { Section } from "./Section";
import { ArrowUpRight } from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalDocumentProps {
  sections: LegalSection[];
  contactEmail: string;
}

export function LegalDocument({ sections, contactEmail }: LegalDocumentProps) {
  return (
    <Section className="pb-24 sm:pb-28">
      <Container className="max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
          {/* Table of contents (desktop) */}
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-32">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-wider text-brand-muted2">
                On this page
              </p>
              <ol className="space-y-1 border-l border-brand-ink/10">
                {sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-brand-muted transition-colors hover:border-[#F75B00] hover:text-[#F75B00]"
                    >
                      <span className="mr-2 font-mono text-xs text-brand-muted2">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Document body */}
          <article className="min-w-0">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 border-t border-brand-ink/10 py-10 first:border-t-0 first:pt-0"
              >
                <p className="mb-3 font-mono text-xs text-[#F75B00]">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h2 className="mb-4 font-heading text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                  {section.title}
                </h2>
                <div className="space-y-4 font-sans text-[15px] leading-relaxed text-brand-muted sm:text-base">
                  {section.body}
                </div>
              </section>
            ))}

            {/* Contact card */}
            <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-brand-ink/10 bg-brand-soft/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="font-heading text-lg font-bold text-brand-ink">Questions about this document?</p>
                <p className="mt-1 text-sm text-brand-muted">Email me and I will get back to you.</p>
              </div>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-ink px-5 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#F75B00]"
              >
                {contactEmail}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
