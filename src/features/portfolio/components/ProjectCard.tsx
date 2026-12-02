"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectItem } from "../types/project.types";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/7191162/pexels-photo-7191162.jpeg?auto=compress&cs=tinysrgb&w=1000";

function ProjectSlideImage({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority: boolean;
}) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      priority={priority}
      onError={() => {
        setImgSrc(FALLBACK_IMAGE);
      }}
    />
  );
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const images = [project.heroImage, ...(project.galleryImages || [])].filter(Boolean);
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (slideIdx: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSlide(slideIdx);
  };

  const primaryTags = project.stack.slice(0, 2);

  return (
    <article className="group relative h-full rounded-[20px] sm:rounded-[22px] p-[7px] pb-0 bg-white dark:bg-[#151622] border border-neutral-200/90 dark:border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.55)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_24px_50px_rgba(0,0,0,0.75)] hover:border-neutral-300 dark:hover:border-white/20 flex flex-col justify-between overflow-hidden">
      {/* Top Photo Frame with Interactive Image Slider (Exact Service Card Spec) */}
      <div className="group/slider relative w-full aspect-[412/350] sm:aspect-[412/365] rounded-[14px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 select-none">
        <Link
          href={`/portfolio/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className="block w-full h-full"
        >
          {images.map((imgUrl, imgIdx) => (
            <div
              key={`${project.id}-img-${imgIdx}`}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                imgIdx === activeSlide
                  ? "opacity-100 z-0 pointer-events-auto"
                  : "opacity-0 z-[-1] pointer-events-none"
              }`}
            >
              <ProjectSlideImage
                src={imgUrl}
                alt={`${project.title} - Preview ${imgIdx + 1}`}
                priority={index < 3 && imgIdx === 0}
              />
            </div>
          ))}
        </Link>

        {/* Top Gradient Overlay for Tag Visibility */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 via-black/15 to-transparent pointer-events-none z-10" />

        {/* Bottom Gradient Overlay for Dots Visibility */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none z-10" />

        {/* Top-Left: Two Frosted Glass Pill Tags */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20 pointer-events-none">
          {primaryTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-[11px] font-sans font-medium shadow-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Top-Right: Star Year Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-xs font-semibold drop-shadow-md z-20 pointer-events-none">
          <Star className="w-3.5 h-3.5 text-white fill-white" />
          <span>{project.year}</span>
        </div>

        {/* Slider Navigation Arrows (Appear on Photo Hover) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous project image"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center transition-all duration-200 hover:scale-110 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 shadow-md cursor-pointer border border-white/15"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next project image"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center transition-all duration-200 hover:scale-110 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 shadow-md cursor-pointer border border-white/15"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.2]" />
            </button>

            {/* Bottom-Center: Clickable Interactive Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
              {images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={(e) => goToSlide(dotIdx, e)}
                  aria-label={`View image ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer shadow-xs ${
                    dotIdx === activeSlide
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/60 hover:bg-white/95"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content Area Below Photo */}
      <div className="px-3.5 sm:px-4 pt-5 pb-5 sm:pb-6 flex-1 flex flex-col justify-between space-y-3.5">
        <div>
          {/* Row 1: Title + Outline Category Badge */}
          <div className="flex items-center justify-between gap-2.5 min-h-[30px]">
            <h3
              data-no-gsap="true"
              style={{
                fontFamily: "var(--font-orlean), 'Orlean', 'Space Grotesk', sans-serif",
              }}
              className="text-xl sm:text-[22px] font-bold tracking-tight text-neutral-900 dark:text-white leading-tight"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="hover:text-[#F75B00] transition-colors"
              >
                {project.title}
              </Link>
            </h3>
            <span className="shrink-0 inline-flex items-center justify-center min-h-[28px] px-3 rounded-full border border-neutral-300 dark:border-neutral-600 text-[11px] sm:text-xs font-sans text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
              {project.categoryLabel}
            </span>
          </div>

          {/* Row 2: Role Metadata (17px Aventa matching Service Card) */}
          <div
            style={{
              fontFamily: "var(--font-aventa), 'Aventa', sans-serif",
              fontSize: "17px",
              lineHeight: "24px",
            }}
            className="!text-[17px] !leading-[24px] text-neutral-500 dark:text-neutral-400 font-light mt-2 flex items-center gap-1"
          >
            <span>{project.role}</span>
          </div>

          {/* Row 3: Overview Description (17px Aventa matching Service Card) */}
          <p
            data-no-gsap="true"
            style={{
              fontFamily: "var(--font-aventa), 'Aventa', sans-serif",
              fontSize: "17px",
              lineHeight: "25px",
            }}
            className="!text-[17px] !leading-[25px] !text-neutral-600 dark:!text-neutral-300 font-light mt-2 line-clamp-2"
          >
            {project.overview}
          </p>
        </div>

        {/* Row 4: Footer with Stack/Case Study Label & Interactive Read More Pill Button */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-white/5">
          <div
            style={{
              fontFamily: "var(--font-orlean), 'Orlean', 'Space Grotesk', sans-serif",
              fontSize: "17px",
              lineHeight: "24px",
            }}
            className="!text-[17px] !leading-[24px] font-medium text-neutral-900 dark:text-white whitespace-nowrap"
          >
            Case Study • {project.year}
          </div>

          <Link
            href={`/portfolio/${project.slug}`}
            className="group/btn relative inline-flex items-center justify-between gap-2.5 h-[38px] sm:h-[40px] pl-4 pr-1.5 rounded-full overflow-hidden transition-all duration-300 bg-[#101820] dark:bg-white text-white dark:text-[#101820] hover:bg-gradient-to-r hover:from-[#F75B00] hover:to-[#EFC320] hover:text-white dark:hover:bg-gradient-to-r dark:hover:from-[#F75B00] dark:hover:to-[#EFC320] dark:hover:text-white hover:shadow-lg hover:shadow-[#F75B00]/30 hover:-translate-y-0.5 active:translate-y-0 select-none shrink-0"
          >
            {/* Shine Sweep Highlight */}
            <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <span
              style={{ fontFamily: "var(--font-aventa), 'Aventa', sans-serif" }}
              className="relative z-10 text-xs sm:text-[13px] font-medium tracking-tight"
            >
              Read More
            </span>
            <span className="relative z-10 w-7 h-7 rounded-full bg-white text-[#101820] dark:bg-[#101820] dark:text-white group-hover/btn:bg-white group-hover/btn:text-[#101820] dark:group-hover/btn:bg-white dark:group-hover/btn:text-[#101820] flex items-center justify-center transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-45 shrink-0 shadow-xs">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
