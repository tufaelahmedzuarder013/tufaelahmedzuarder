"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { PROJECTS } from "@/features/portfolio/data/projects.data";

const FEATURED_COUNT = 5;

export function FeaturedWork() {
  const featured = PROJECTS.slice(0, FEATURED_COUNT);

  return (
    <section className="bg-brand-bg py-20 sm:py-28 lg:py-32">
      <Container>
        {/* Header */}
        <div className="mb-14 flex flex-col gap-8 sm:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>{"// Selected Projects"}</Eyebrow>
            <h2 data-no-gsap="true" className="mt-3 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-brand-ink sm:text-4xl md:text-5xl">
              Recent featured work.
            </h2>
            <p data-no-gsap="true" className="mt-4 max-w-xl font-sans text-base leading-relaxed text-brand-muted">
              A curated selection of high-impact architectures, scalable SaaS platforms, and conversion-focused web applications.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/portfolio"
              variant="ghost"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              View all 12 projects
            </Button>
          </div>
        </div>

        {/* Projects: first one full width on tablet+, rest in two columns */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-16">
          {featured.map((project, idx) => {
            const isLead = idx === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: "easeOut" }}
                className={isLead ? "md:col-span-2" : ""}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group block"
                >
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden rounded-2xl bg-brand-soft ${
                      isLead ? "aspect-[16/9] md:aspect-[2/1]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes={isLead ? "(max-width: 768px) 100vw, 1000px" : "(max-width: 768px) 100vw, 520px"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Meta line */}
                  <div className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-brand-muted2">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span className="h-px w-6 bg-brand-ink/15" />
                    <span>{project.categoryLabel}</span>
                    <span className="ml-auto">{project.year || "2025"}</span>
                  </div>

                  {/* Title */}
                  <div className="mt-3 flex items-start justify-between gap-4">
                    <h3 data-no-gsap="true" className="font-heading text-xl font-bold tracking-tight text-brand-ink transition-colors duration-300 group-hover:text-[#F75B00] sm:text-2xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-brand-ink/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F75B00]" />
                  </div>

                  {/* Summary */}
                  <p data-no-gsap="true" className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-brand-muted">
                    {project.summary || project.overview}
                  </p>

                  {/* Stack */}
                  <p data-no-gsap="true" className="mt-4 font-mono text-[11px] text-brand-muted2">
                    {[
                      ...project.stack.slice(0, 4),
                      ...(project.stack.length > 4 ? [`+${project.stack.length - 4}`] : []),
                    ].join("  ·  ")}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-brand-ink/10 pt-10 sm:mt-24 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-soft">
              <Image
                src="/images/Tufael (3).png"
                alt="Tufael Ahmed Zuarder"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-brand-ink sm:text-base">
                Digital architecture & design partner.
              </p>
              <p className="font-mono text-xs text-brand-muted">
                Open for new full-stack contracts & product sprints in 2026.
              </p>
            </div>
          </div>

          <Button
            href="/portfolio"
            variant="primary"
            size="md"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            Browse Full Archive
          </Button>
        </div>
      </Container>
    </section>
  );
}
