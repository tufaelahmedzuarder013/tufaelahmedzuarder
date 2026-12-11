"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SkillsMatrix } from "@/features/about/components/SkillsMatrix";
import {
  DETAILED_EXPERIENCE,
  DOMAIN_EXPERTISE,
} from "../data/experiencePage.data";

export function ExperienceShowcase() {
  return (
    <>
      {/* 1. Career Progression & Engineering Roles */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-brand-bg">
        <Container>
          <div className="max-w-2xl mb-12 md:mb-16">
            <Eyebrow>{"// Career Journey"}</Eyebrow>
            <h2
              data-no-gsap="true"
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-ink mb-4 leading-tight"
            >
              5+ years turning complex ideas into shipped products.
            </h2>
            <p
              data-no-gsap="true"
              className="!text-base !leading-relaxed text-brand-muted"
            >
              From UI/UX studios and digital product agencies to leading full-stack
              engineering for global founders—every role strengthened how I architect,
              design, and ship software.
            </p>
          </div>

          <div className="relative space-y-8">
            {DETAILED_EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative flex gap-5 sm:gap-8 group"
              >
                {/* Vertical Timeline Spine */}
                <div className="hidden sm:flex flex-col items-center pt-2">
                  <span className="w-10 h-10 rounded-2xl bg-[#FFF5EE] border border-[#F75B00]/30 text-[#F75B00] flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  {idx < DETAILED_EXPERIENCE.length - 1 && (
                    <span className="w-[1.5px] flex-1 bg-gradient-to-b from-[#F75B00]/50 via-[#EFC320]/35 to-transparent mt-3 min-h-[40px]" />
                  )}
                </div>

                {/* Role Detail Card */}
                <div className="flex-1 rounded-3xl bg-white border border-neutral-200/85 p-6 sm:p-8 lg:p-9 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.07)] hover:border-[#F75B00]/35 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3.5 py-1 rounded-full bg-[#FFF3E9] border border-[#FFE0C7] text-[#C24A00] font-mono text-xs font-semibold">
                        {item.period}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200/80 text-neutral-600 font-mono text-xs">
                        {item.mode}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-brand-muted2 uppercase tracking-wider">
                      0{idx + 1} / Role
                    </span>
                  </div>

                  <h3
                    data-no-gsap="true"
                    className="font-heading text-2xl sm:text-[26px] font-bold text-[#101820] mb-1 leading-snug"
                  >
                    {item.role}
                  </h3>
                  <div className="font-mono text-xs sm:text-sm text-[#F75B00] font-medium mb-4">
                    {item.organization}
                  </div>

                  <p
                    data-no-gsap="true"
                    className="!text-[16px] !leading-[26px] !text-[#334155] mb-6"
                  >
                    {item.summary}
                  </p>

                  {/* Key Outcomes */}
                  <ul className="space-y-2.5 mb-6">
                    {item.highlights.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#1E293B] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2E8569] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Pills */}
                  <div className="pt-5 border-t border-neutral-100 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full border border-neutral-200/90 bg-[#FAFAFC] text-neutral-700 font-mono text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Domain & Systems Experience Grid */}
      <section className="py-16 md:py-24 border-t border-neutral-200/70 bg-brand-soft/45">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F75B00]/10 text-[#F75B00] font-mono text-xs mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>Production Domains</span>
              </div>
              <h2
                data-no-gsap="true"
                className="font-heading text-3xl sm:text-4xl font-bold text-brand-ink"
              >
                Systems &amp; industries delivered.
              </h2>
            </div>
            <p
              data-no-gsap="true"
              className="!text-[15px] !leading-relaxed text-brand-muted max-w-md"
            >
              Real-world product architectures engineered across high-growth business
              verticals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOMAIN_EXPERTISE.map((domain, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-neutral-200/85 p-7 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:border-[#F75B00]/40 transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3
                    data-no-gsap="true"
                    className="font-heading text-xl font-bold text-[#101820]"
                  >
                    {domain.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-[#FFF3E9] text-[#C24A00] font-mono text-[11px] font-semibold whitespace-nowrap">
                    {domain.metric}
                  </span>
                </div>
                <p
                  data-no-gsap="true"
                  className="!text-[15px] !leading-[24px] !text-[#475569] mb-5"
                >
                  {domain.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {domain.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-neutral-100 text-neutral-700 font-mono text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Technical Stack Matrix */}
      <section className="py-16 md:py-24 border-t border-neutral-200/70 bg-brand-bg">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F75B00]/10 text-[#F75B00] font-mono text-xs mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technical Stack</span>
            </div>
            <h2
              data-no-gsap="true"
              className="font-heading text-3xl sm:text-4xl font-bold text-brand-ink mb-3"
            >
              Tools &amp; engineering capabilities.
            </h2>
            <p
              data-no-gsap="true"
              className="!text-[15px] !leading-relaxed text-brand-muted"
            >
              Battle-tested technologies used daily to build fast, reliable, and
              maintainable digital products.
            </p>
          </div>

          <SkillsMatrix />
        </Container>
      </section>
    </>
  );
}
