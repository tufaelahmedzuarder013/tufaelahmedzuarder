"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface GsapAnimationProviderProps {
  children: React.ReactNode;
}

/**
 * React sets an internal `__reactFiber$` key on DOM nodes it has hydrated (or created).
 * Server-rendered nodes that are still waiting for hydration (e.g. inside next/dynamic
 * sections) do not have it yet. Touching them early causes hydration mismatch errors.
 */
function isHydrated(el: HTMLElement): boolean {
  return Object.keys(el).some((key) => key.startsWith("__reactFiber$"));
}

/**
 * React leaves `<!--$?-->` (pending) or `<!--$!-->` (errored) comment markers for Suspense
 * boundaries that have not been hydrated yet. While any exist, the page is still hydrating
 * and GSAP must not touch the DOM.
 */
function hydrationPending(): boolean {
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_COMMENT);
  while (walker.nextNode()) {
    const value = walker.currentNode.nodeValue;
    if (value === "$?" || value === "$!") return true;
  }
  return false;
}

/**
 * Applies a smooth scroll-driven highlight to a paragraph without mutating its DOM or text nodes,
 * preventing React hydration mismatch errors.
 */
function processParagraphHighlight(
  p: HTMLElement,
  triggers: ScrollTrigger[]
): void {
  if (!isHydrated(p)) return;
  if (p.getAttribute("data-gsap-processed") === "true") return;

  // Skip excluded elements: navigation, footer, buttons, client reviews, dark impact sections, or elements with data-no-gsap
  if (
    p.closest(
      "footer, nav, button, form, [aria-live], [data-no-gsap], .client-reviews-section, .about-dark-impact, .cta-banner-dark"
    ) ||
    p.hasAttribute("data-no-gsap")
  ) {
    return;
  }

  const text = p.textContent || "";
  const wordsCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (wordsCount < 4 || wordsCount > 100) return;

  p.setAttribute("data-gsap-processed", "true");

  const isSticky = Boolean(p.closest(".sticky, [class*='sticky']"));

  // Smooth CSS transform & opacity animation without modifying innerHTML
  const anim = gsap.fromTo(
    p,
    { opacity: 0.35, y: 10 },
    {
      opacity: 1,
      y: 0,
      ease: "power1.out",
      scrollTrigger: {
        trigger: isSticky ? (p.closest(".sticky") as HTMLElement) || p : p,
        start: isSticky ? "top 80%" : "top 86%",
        end: isSticky ? "top 30%" : "bottom 56%",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    }
  );

  if (anim.scrollTrigger) {
    triggers.push(anim.scrollTrigger);
  }
}

export function GsapAnimationProvider({ children }: GsapAnimationProviderProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // 1. Initialize Lenis Smooth Scroll integrated with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      infinite: false,
    });

    lenisRef.current = lenis;

    if (typeof window !== "undefined") {
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
    }

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
      if (typeof window !== "undefined") {
        delete (window as unknown as { lenis?: Lenis }).lenis;
      }
    };
  }, []);

  // 2. Safe Scroll-Driven Text Illumination (Zero DOM mutation)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];
    const processedElements: HTMLElement[] = [];

    // Helper to scan and process paragraphs and headings safely
    // Give React time to finish hydrating lazy sections before touching any DOM
    let hydrationSettled = false;
    const settleTimer = setTimeout(() => {
      hydrationSettled = true;
    }, 2500);

    const scanAll = () => {
      if (!hydrationSettled || hydrationPending()) return;

      // A. Process paragraphs
      const paragraphs = document.querySelectorAll<HTMLElement>(
        "main p:not([data-no-gsap]), p:not([data-no-gsap])"
      );
      paragraphs.forEach((p) => {
        if (!p.hasAttribute("data-gsap-processed")) {
          processParagraphHighlight(p, triggers);
          if (p.getAttribute("data-gsap-processed") === "true") {
            processedElements.push(p);
          }
        }
      });

      // B. Safe Heading Scroll Reveal
      const headings = document.querySelectorAll<HTMLElement>(
        "main h1:not([data-no-gsap]):not(.cta-banner-heading), main h2:not([data-no-gsap]):not(.cta-banner-heading), main h3:not([data-no-gsap]):not(.cta-banner-heading), main .gsap-heading:not(.cta-banner-heading)"
      );

      headings.forEach((heading) => {
        if (heading.getAttribute("data-gsap-processed") === "true") return;
        if (!isHydrated(heading)) return;
        if (
          heading.closest(
            ".cta-banner-dark, .about-dark-impact, .client-reviews-section, .hero-section, .services-hero-section"
          ) ||
          heading.hasAttribute("data-no-gsap")
        ) {
          return;
        }

        heading.setAttribute("data-gsap-processed", "true");
        processedElements.push(heading);

        const anim = gsap.fromTo(
          heading,
          { opacity: 0.35, y: 16 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 92%",
              end: "top 65%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );

        if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
      });
    };

    // Initial scan
    scanAll();

    // Re-scan after App Router route transitions and refresh ScrollTrigger
    // Rescan a few times so lazily hydrated sections (next/dynamic) get processed once React has hydrated them
    const refreshTimers = [150, 500, 1500, 3000, 6000].map((delay) =>
      setTimeout(() => {
        scanAll();
        ScrollTrigger.refresh();
      }, delay)
    );

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    let resizeTimer: NodeJS.Timeout | null = null;
    const onWindowResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", onWindowResize, { passive: true });

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      clearTimeout(settleTimer);
      window.removeEventListener("resize", onWindowResize);
      refreshTimers.forEach(clearTimeout);
      triggers.forEach((t) => t.kill());
      processedElements.forEach((el) => {
        el.removeAttribute("data-gsap-processed");
      });
    };
  }, [pathname]);

  return <>{children}</>;
}
