"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { PROJECTS } from "../data/projects.data";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  limit?: number;
}

const INITIAL_VISIBLE = 6;
const LOAD_STEP = 6;

export function ProjectGrid({ limit }: ProjectGridProps) {
  const activeCategory = useAppSelector(
    (state) => state.portfolio.activeCategory
  );

  const [visibleCount, setVisibleCount] = useState(limit ?? INITIAL_VISIBLE);

  useEffect(() => {
    setVisibleCount(limit ?? INITIAL_VISIBLE);
  }, [activeCategory, limit]);

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === "all") return true;
    return p.category === activeCategory;
  });

  const displayedProjects = limit
    ? filteredProjects.slice(0, limit)
    : filteredProjects.slice(0, visibleCount);

  const hasMore = !limit && visibleCount < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + LOAD_STEP);
  };

  return (
    <>
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 lg:gap-9"
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
              className="h-full"
            >
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {hasMore && (
        <div className="mt-12 sm:mt-16 flex justify-center items-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="group/btn relative inline-flex items-center justify-center gap-3 h-[48px] sm:h-[52px] pl-6 sm:pl-8 pr-2.5 sm:pr-3 rounded-full overflow-hidden transition-all duration-300 bg-[#101820] dark:bg-white text-white dark:text-[#101820] hover:bg-gradient-to-r hover:from-[#F75B00] hover:to-[#EFC320] hover:text-white dark:hover:bg-gradient-to-r dark:hover:from-[#F75B00] dark:hover:to-[#EFC320] dark:hover:text-white hover:shadow-xl hover:shadow-[#F75B00]/30 hover:-translate-y-1 active:translate-y-0 cursor-pointer select-none border border-black/10 dark:border-white/10"
            aria-label="Load more projects"
          >
            {/* Shine Sweep Highlight */}
            <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[300%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <span
              style={{
                fontFamily: "var(--font-aventa), 'Aventa', sans-serif",
                fontSize: "16px",
                fontWeight: 500,
              }}
              className="relative z-10 tracking-normal"
            >
              Load More
            </span>

            <span className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#101820] dark:bg-[#101820] dark:text-white group-hover/btn:bg-white group-hover/btn:text-[#101820] dark:group-hover/btn:bg-white dark:group-hover/btn:text-[#101820] flex items-center justify-center transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:translate-y-0.5 shrink-0 shadow-xs">
              <ChevronDown className="w-4 h-4 stroke-[2.4]" />
            </span>
          </button>
        </div>
      )}
    </>
  );
}
