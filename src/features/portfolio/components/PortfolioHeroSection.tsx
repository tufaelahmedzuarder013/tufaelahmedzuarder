"use client";

import React from "react";
import Link from "next/link";

export function PortfolioHeroSection() {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="pfh-hero"
      aria-labelledby="portfolio-hero-title"
      data-no-gsap="true"
      suppressHydrationWarning
    >
      <div className="pfh-stage" suppressHydrationWarning>
        {/* Curving Architectural Connector Lines */}
        <svg className="pfh-connectors" viewBox="0 0 1114 701" preserveAspectRatio="none" aria-hidden="true">
          <path d="M155 296C155 371 228 416 326 447" />
          <path d="M941 372C936 421 887 454 806 475" />
        </svg>

        {/* Central Intro Headline & Actions */}
        <div className="pfh-intro" suppressHydrationWarning>
          <h1 id="portfolio-hero-title" className="pfh-title" data-no-gsap="true" suppressHydrationWarning>
            <span>Architectural code</span>
            <em>engineered to scale.</em>
          </h1>
          <p className="pfh-subtitle" data-no-gsap="true" suppressHydrationWarning>
            Full-stack engineering, high-performance web systems,
            <br className="pfh-desktopBreak" /> and bespoke UI/UX design systems crafted for high-growth businesses.
          </p>
          <div className="pfh-actions" suppressHydrationWarning>
            <a className="pfh-primaryButton" href="#projects" onClick={scrollToProjects}>
              Explore Projects <span aria-hidden="true">→</span>
            </a>
            <Link className="pfh-secondaryButton" href="/contact">
              <span className="pfh-playIcon" aria-hidden="true">▶</span>
              Watch showreel
            </Link>
          </div>
        </div>

        {/* Circular Revolving Badge */}
        <div className="pfh-badge" aria-hidden="true" suppressHydrationWarning>
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="portfolio-hero-badge-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text suppressHydrationWarning>
              <textPath href="#portfolio-hero-badge-path">FULL-STACK · BESPOKE UI/UX · </textPath>
            </text>
            <path className="pfh-badgeStar" d="M50 31 L52.5 46 L59 49 L52.5 51.5 L50 68 L47.5 51.5 L41 49 L47.5 46 Z" />
            <path className="pfh-badgeStar" d="M39 49h22M50 38v23" />
          </svg>
        </div>

        {/* Floating Left Card */}
        <div className="pfh-leftCard" suppressHydrationWarning>
          <div className="pfh-soundIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M4 10v4M7 8v8M10 5v14M13 8v8M16 10v4M19 11v2" />
            </svg>
          </div>
          <p className="pfh-cardTitle" data-no-gsap="true" suppressHydrationWarning>
            Turn vision<br />into scalable code.
          </p>
          <p className="pfh-cardText" data-no-gsap="true" suppressHydrationWarning>
            Clean architecture, <br />CI/CD and fast load.
          </p>
        </div>

        {/* Floating Right Card */}
        <div className="pfh-rightCard" suppressHydrationWarning>
          <div className="pfh-cardAvatars" aria-hidden="true"></div>
          <p className="pfh-cardTitle" data-no-gsap="true" suppressHydrationWarning>
            Intuitive UI,<br />any screen.
          </p>
          <p className="pfh-cardText" data-no-gsap="true" suppressHydrationWarning>
            Design systems built <br />for conversion.
          </p>
        </div>

        {/* Floating Trust Indicator (Bottom Left) */}
        <div className="pfh-trust" suppressHydrationWarning>
          <span className="pfh-dash" aria-hidden="true"></span>
          <p data-no-gsap="true" suppressHydrationWarning>
            Trusted by founders and<br />engineering teams globally.
          </p>
          <div className="pfh-trustAvatars" aria-hidden="true"></div>
        </div>

        {/* Floating Note (Bottom Right) */}
        <div className="pfh-note" suppressHydrationWarning>
          <span className="pfh-noteStar" aria-hidden="true">✦</span>
          <p data-no-gsap="true" suppressHydrationWarning>
            <span className="pfh-dash" aria-hidden="true"></span>Zero tech debt.<br />
            <span className="pfh-noteIndent">Maximum scale.</span>
          </p>
        </div>

        {/* Central Visual: Reference Artwork (Man with 3D Orbiting Halo of Cards) */}
        <div className="pfh-visual">
          <img
            className="pfh-referenceImage"
            src="/portfolio-hero-reference.png"
            width="1114"
            height="701"
            alt="Portrait surrounded by floating focus, ideas, and planning cards"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
