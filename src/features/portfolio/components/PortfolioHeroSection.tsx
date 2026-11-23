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
    <section className="pfh-hero" aria-labelledby="portfolio-hero-title">
      <div className="pfh-stage">
        {/* Curving Architectural Connector Lines */}
        <svg className="pfh-connectors" viewBox="0 0 1114 701" preserveAspectRatio="none" aria-hidden="true">
          <path d="M155 296C155 371 228 416 326 447" />
          <path d="M941 372C936 421 887 454 806 475" />
        </svg>

        {/* Central Intro Headline & Actions */}
        <div className="pfh-intro">
          <h1 id="portfolio-hero-title" className="pfh-title">
            <span>Architectural code</span>
            <em>engineered to scale.</em>
          </h1>
          <p className="pfh-subtitle">
            Full-stack engineering, high-performance web systems,
            <br className="pfh-desktopBreak" /> and bespoke UI/UX design systems crafted for high-growth businesses.
          </p>
          <div className="pfh-actions">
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
        <div className="pfh-badge" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="portfolio-hero-badge-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text>
              <textPath href="#portfolio-hero-badge-path">FULL-STACK · BESPOKE UI/UX · </textPath>
            </text>
            <path className="pfh-badgeStar" d="M50 31 L52.5 46 L59 49 L52.5 51.5 L50 68 L47.5 51.5 L41 49 L47.5 46 Z" />
            <path className="pfh-badgeStar" d="M39 49h22M50 38v23" />
          </svg>
        </div>

        {/* Floating Left Card */}
        <div className="pfh-leftCard">
          <div className="pfh-soundIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M4 10v4M7 8v8M10 5v14M13 8v8M16 10v4M19 11v2" />
            </svg>
          </div>
          <p className="pfh-cardTitle">
            Turn vision<br />into scalable code.
          </p>
          <p className="pfh-cardText">
            Clean architecture, CI/CD<br />&amp; sub-second speed.
          </p>
        </div>

        {/* Floating Right Card */}
        <div className="pfh-rightCard">
          <div className="pfh-cardAvatars" aria-hidden="true" />
          <p className="pfh-cardTitle">
            Intuitive UI,<br />any screen.
          </p>
          <p className="pfh-cardText">
            Bespoke design systems<br />crafted for conversion.
          </p>
        </div>

        {/* Floating Trust Indicator (Bottom Left) */}
        <div className="pfh-trust">
          <span className="pfh-dash" aria-hidden="true" />
          <p>Trusted by founders &amp;<br />engineering teams globally.</p>
          <div className="pfh-trustAvatars" aria-hidden="true" />
        </div>

        {/* Floating Note (Bottom Right) */}
        <div className="pfh-note">
          <span className="pfh-noteStar" aria-hidden="true">✦</span>
          <p>
            <span className="pfh-dash" aria-hidden="true" />Zero tech debt.<br />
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

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap");

        .pfh-hero {
          width: 100%;
          overflow: hidden;
          background: #FAF9F7;
          color: #101010;
          font-family: var(--font-aventa), 'Aventa', var(--font-plus-jakarta-sans), system-ui, -apple-system, sans-serif;
          -webkit-font-smoothing: antialiased;
          padding-top: 82px;
          border-bottom: 1px solid #EDEDEB;
        }

        .pfh-hero *, .pfh-hero *::before, .pfh-hero *::after {
          box-sizing: border-box;
        }

        .pfh-stage {
          position: relative;
          width: min(100%, 1160px);
          aspect-ratio: 1114 / 725;
          margin-inline: auto;
          overflow: hidden;
        }

        .pfh-intro {
          position: absolute;
          z-index: 4;
          inset: 2.8% 10% auto;
          text-align: center;
        }

        .pfh-title {
          margin: 0;
          font-family: 'Instrument Serif', var(--font-orlean), 'Orlean', Georgia, serif !important;
          font-size: clamp(44px, 5.8vw, 74px);
          font-weight: 400;
          letter-spacing: -0.015em;
          line-height: 1.02;
          color: #111111;
        }

        .pfh-title span, .pfh-title em {
          display: block;
          white-space: nowrap;
        }

        .pfh-title span {
          font-style: normal;
          color: #111111;
        }

        .pfh-title em {
          font-family: 'Instrument Serif', var(--font-orlean), 'Orlean', Georgia, serif !important;
          font-weight: 400;
          font-style: italic;
          color: #111111;
        }

        .pfh-subtitle {
          margin: 14px auto 0;
          color: #6E7175;
          font-family: var(--font-aventa), 'Aventa', var(--font-plus-jakarta-sans), sans-serif !important;
          font-size: clamp(12px, 1.15vw, 14.5px);
          line-height: 1.42;
          max-width: 560px;
          font-weight: 400;
        }

        .pfh-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-top: 16px;
        }

        .pfh-primaryButton, .pfh-secondaryButton {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 38px;
          padding: 0 20px;
          border-radius: 999px;
          font-family: var(--font-aventa), 'Aventa', system-ui, sans-serif;
          font-size: 12px;
          font-weight: 500;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
        }

        .pfh-primaryButton {
          border: 1px solid #111111;
          background: #111111;
          color: #FFFFFF !important;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
        }

        .pfh-primaryButton:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
        }

        .pfh-secondaryButton {
          border: 1px solid #E5E5E2;
          background: rgba(255, 255, 255, 0.92);
          color: #111111 !important;
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .pfh-secondaryButton:hover {
          background: #FFFFFF;
          border-color: #D6D6D2;
          transform: translateY(-2px);
        }

        .pfh-primaryButton:focus-visible, .pfh-secondaryButton:focus-visible {
          outline: 2px solid #7A7A7A;
          outline-offset: 3px;
        }

        .pfh-playIcon {
          display: inline-grid;
          width: 16px;
          height: 16px;
          place-items: center;
          padding-left: 2px;
          border-radius: 50%;
          background: #111111;
          color: #FFFFFF;
          font-size: 7px;
          line-height: 1;
          flex-shrink: 0;
        }

        .pfh-connectors {
          position: absolute;
          inset: 0;
          z-index: 1;
          width: 100%;
          height: 100%;
          fill: none;
          stroke: #DCDCD8;
          stroke-width: 1;
        }

        @keyframes pfh-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .pfh-badge {
          position: absolute;
          z-index: 4;
          top: 8.5%;
          right: 5.5%;
          width: 6.8%;
          min-width: 64px;
        }

        .pfh-badge svg {
          display: block;
          width: 100%;
          overflow: visible;
          animation: pfh-spin 26s linear infinite;
          transform-origin: center;
        }

        .pfh-badge text {
          font-family: var(--font-aventa), 'Aventa', Arial, sans-serif;
          font-size: 7px;
          font-weight: 600;
          letter-spacing: 1.6px;
          fill: #111111;
        }

        .pfh-badgeStar {
          fill: #111111;
          stroke: #111111;
          stroke-width: 0.6;
        }

        .pfh-leftCard, .pfh-rightCard {
          position: absolute;
          z-index: 3;
          width: 17%;
          min-width: 176px;
          max-width: 204px;
          padding: 16px 18px;
          border: 1px solid #ECECE8;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.72);
          box-shadow: 0 10px 32px rgba(0, 0, 0, 0.024);
          backdrop-filter: blur(14px);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .pfh-leftCard {
          top: 19%;
          left: 5.5%;
          transform: rotate(-5deg);
        }

        .pfh-leftCard:hover {
          transform: translateY(-3px) rotate(-3deg);
          box-shadow: 0 14px 38px rgba(0, 0, 0, 0.04);
        }

        .pfh-rightCard {
          top: 30%;
          right: 6%;
          transform: rotate(6deg);
        }

        .pfh-rightCard:hover {
          transform: translateY(-3px) rotate(4deg);
          box-shadow: 0 14px 38px rgba(0, 0, 0, 0.04);
        }

        .pfh-soundIcon {
          display: grid;
          width: 28px;
          height: 28px;
          place-items: center;
          border-radius: 50%;
          background: #F4F4F0;
          color: #111111;
        }

        .pfh-soundIcon svg {
          width: 18px;
          height: 18px;
        }

        .pfh-cardTitle {
          margin: 11px 0 0;
          font-family: var(--font-aventa), 'Aventa', Arial, sans-serif;
          font-size: clamp(11.5px, 1.1vw, 13.5px);
          font-weight: 600;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #111111;
          white-space: nowrap;
        }

        .pfh-cardText {
          margin: 6px 0 0;
          color: #7A7A7A;
          font-family: var(--font-aventa), 'Aventa', Arial, sans-serif;
          font-size: clamp(9px, 0.85vw, 11px);
          line-height: 1.35;
          white-space: nowrap;
        }

        .pfh-cardAvatars, .pfh-trustAvatars {
          background-image: url("/portfolio-hero-reference.png");
          background-repeat: no-repeat;
          background-size: 1114px 701px;
        }

        .pfh-cardAvatars {
          width: 77px;
          height: 29px;
          background-position: -902px -240px;
          border-radius: 20px;
        }

        .pfh-trust {
          position: absolute;
          z-index: 3;
          top: 74%;
          left: 4.8%;
          color: #7A7A7A;
          font-family: var(--font-aventa), 'Aventa', Arial, sans-serif;
          font-size: clamp(10px, 1.1vw, 12.5px);
          line-height: 1.25;
        }

        .pfh-trust p {
          margin: 8px 0 8px;
          color: #7A7A7A;
        }

        .pfh-dash {
          display: inline-block;
          width: 20px;
          height: 1px;
          background: #BCBCB8;
          vertical-align: middle;
        }

        .pfh-trustAvatars {
          width: 105px;
          height: 31px;
          background-position: -52px -565px;
          border-radius: 20px;
        }

        .pfh-note {
          position: absolute;
          z-index: 3;
          top: 77%;
          right: 5.5%;
          color: #7A7A7A;
          font-family: var(--font-aventa), 'Aventa', Arial, sans-serif;
          font-size: clamp(10px, 1.05vw, 12px);
          line-height: 1.25;
        }

        .pfh-noteStar {
          display: block;
          margin: 0 0 8px 36px;
          color: #111111;
          font-size: 20px;
          line-height: 1;
        }

        .pfh-note p {
          margin: 0;
          color: #7A7A7A;
        }

        .pfh-note .pfh-dash {
          margin-right: 10px;
          vertical-align: 4px;
        }

        .pfh-noteIndent {
          padding-left: 31px;
          color: #111111;
          font-weight: 500;
        }

        /* The original reference is cropped in CSS to preserve the exact central artwork */
        .pfh-visual {
          position: absolute;
          z-index: 2;
          left: 25.1346%;
          top: 45%;
          width: 49.3716%;
          height: 55%;
          overflow: hidden;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        }

        .pfh-referenceImage {
          position: absolute;
          display: block;
          max-width: none;
          width: 202.5455%;
          height: auto;
          left: -50.9091%;
          top: -77.919%;
        }

        @media (max-width: 900px) {
          .pfh-hero {
            padding-top: 76px;
          }

          .pfh-stage {
            min-height: 860px;
            aspect-ratio: auto;
          }

          .pfh-intro {
            inset: 28px 5% auto;
          }

          .pfh-title {
            font-size: clamp(40px, 9vw, 62px);
            line-height: 0.96;
          }

          .pfh-subtitle {
            max-width: 360px;
            margin: 18px auto 0;
            font-size: 13px;
            line-height: 1.4;
          }

          .pfh-desktopBreak {
            display: none;
          }

          .pfh-actions {
            margin-top: 18px;
          }

          .pfh-primaryButton, .pfh-secondaryButton {
            min-height: 40px;
            font-size: 12px;
          }

          .pfh-badge {
            top: 18px;
            right: 4%;
            width: 50px;
            opacity: 0.85;
          }

          .pfh-connectors {
            display: none;
          }

          .pfh-leftCard, .pfh-rightCard {
            width: 165px;
            min-width: 165px;
            padding: 14px 16px;
            border-radius: 18px;
          }

          .pfh-leftCard {
            top: 310px;
            left: 5%;
          }

          .pfh-rightCard {
            top: 315px;
            right: 5%;
          }

          .pfh-cardTitle {
            font-size: 12.5px;
          }

          .pfh-cardText {
            font-size: 10px;
          }

          .pfh-trust {
            top: 480px;
            left: 5%;
            font-size: 11px;
          }

          .pfh-note {
            top: 490px;
            right: 5%;
            font-size: 11px;
          }

          .pfh-noteStar {
            font-size: 18px;
          }

          .pfh-visual {
            left: 50%;
            top: auto;
            bottom: 0;
            width: min(100%, 500px);
            height: auto;
            aspect-ratio: 550 / 394;
            transform: translateX(-50%);
          }
        }

        @media (max-width: 480px) {
          .pfh-stage {
            min-height: 890px;
          }

          .pfh-title {
            font-size: 36px;
          }

          .pfh-leftCard, .pfh-rightCard {
            width: 148px;
            min-width: 148px;
            padding: 12px;
          }

          .pfh-leftCard {
            top: 330px;
            left: 4%;
          }

          .pfh-rightCard {
            top: 335px;
            right: 4%;
          }

          .pfh-cardTitle {
            font-size: 11.5px;
          }

          .pfh-cardText {
            font-size: 9.5px;
          }

          .pfh-trust {
            top: 505px;
            left: 4%;
          }

          .pfh-note {
            top: 515px;
            right: 4%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pfh-primaryButton, .pfh-secondaryButton {
            transition: none;
          }
          .pfh-badge svg {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
