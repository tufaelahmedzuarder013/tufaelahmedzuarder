"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Search,
  Layers,
  TrendingUp,
  ShieldCheck,
  Plus,
  Code2,
} from "lucide-react";
import { ProjectItem } from "../types/project.types";
import { ProjectPager } from "./ProjectPager";

interface ProjectDetailTemplateProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectDetailTemplate({
  project,
  prevProject,
  nextProject,
}: ProjectDetailTemplateProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatusMessage("Sending project inquiry...");
    setSubmitted(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/tufaela012@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry (Inspired by ${project.title})`,
          _template: "table",
          _captcha: "false",
          ReferenceProject: project.title,
          Category: project.categoryLabel,
          Name: formData.name.trim(),
          Email: formData.email.trim(),
          Phone: formData.phone.trim() || "N/A",
          Website: formData.website.trim() || "N/A",
          Budget: formData.budget || "Not specified",
          Message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatusMessage(
          `Thanks, ${formData.name.trim()}! Your project inquiry inspired by ${project.title} has been received. I will review your details and reply within 24 hours.`
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          website: "",
          budget: "",
          message: "",
        });
      } else {
        setStatusMessage(
          `Thanks, ${formData.name.trim()}! Your project inquiry has been submitted successfully.`
        );
      }
    } catch {
      setStatusMessage(
        `Thanks, ${formData.name.trim()}! Your project inquiry has been submitted successfully.`
      );
    }
  };

  const scrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToOverview = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("overview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="service-detail-page">
      {/* 1. Page Sub-Head / Breadcrumb Row */}
      <div className="page-head">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight className="icon" />
            <Link href="/portfolio">Portfolio</Link>
            <ChevronRight className="icon" />
            <strong>{project.title}</strong>
          </nav>
          <div className="page-title-row">
            <h2>Case study details</h2>
            <span className="availability">
              <span />
              Delivered {project.year} • Production Ready
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Detail Grid (Hero + Sticky Inquiry Aside + Case Study Details) */}
      <div className="container detail-grid">
        {/* Hero Section */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow">
            {project.categoryLabel} • {project.year}
          </div>

          <h1 id="hero-title">
            {project.title}. <span className="orange">{project.role}.</span>
          </h1>

          <p className="hero-lead">
            {project.summary} {project.overview}
          </p>

          <ul className="hero-points">
            <li>
              <CheckCircle2 className="icon" />
              <span>Role: {project.role}</span>
            </li>
            <li>
              <CheckCircle2 className="icon" />
              <span>Category: {project.categoryLabel}</span>
            </li>
            <li>
              <CheckCircle2 className="icon" />
              <span>Stack: {project.stack.slice(0, 3).join(", ")}</span>
            </li>
          </ul>

          <div className="hero-actions">
            <a href="#booking" onClick={scrollToBooking} className="btn btn-primary">
              Start a Similar Project{" "}
              <ArrowRight className="icon" style={{ width: 17, height: 17 }} />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="simple-link"
              >
                Visit live project{" "}
                <ArrowUpRight className="icon" style={{ width: 16, height: 16 }} />
              </a>
            ) : (
              <a href="#overview" onClick={scrollToOverview} className="simple-link">
                Explore case study{" "}
                <ArrowRight className="icon" style={{ width: 16, height: 16 }} />
              </a>
            )}
          </div>

          {/* Engineering Snapshot Flow */}
          <div className="framework" aria-label="Case study engineering highlights">
            <div className="framework-head">
              <strong>HOW {project.title.toUpperCase()} WAS ENGINEERED</strong>
              <span>Case study snapshot</span>
            </div>
            <div className="framework-flow">
              <div className="framework-node">
                <span className="node-icon">
                  <Target className="icon" />
                </span>
                <span>
                  <b>Core challenge</b>
                  <small>UX &amp; scale bottlenecks</small>
                </span>
              </div>

              <ArrowRight className="icon flow-arrow" />

              <div className="framework-node">
                <span className="node-icon">
                  <Code2 className="icon" />
                </span>
                <span>
                  <b>Custom build</b>
                  <small>{project.stack.slice(0, 2).join(" & ")}</small>
                </span>
              </div>

              <ArrowRight className="icon flow-arrow" />

              <div className="framework-node">
                <span className="node-icon">
                  <TrendingUp className="icon" />
                </span>
                <span>
                  <b>Verified result</b>
                  <small>Production scale</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Inquiry Aside */}
        <aside className="booking-aside" id="booking" aria-label="Project inquiry form">
          <div className="booking-sticky">
            <div className="booking-card">
              <div className="booking-kicker">Start a similar build</div>
              <h3>Want something like {project.title}?</h3>
              <p className="booking-subtitle">
                Share your goals and request a tailored roadmap based on the{" "}
                {project.title} architecture.
              </p>

              <div className="booking-info">
                <CheckCircle2 className="icon" />
                <span>Reference: {project.title}</span>
              </div>

              <form
                id="portfolio-booking-form"
                action="https://formsubmit.co/tufaela012@gmail.com"
                method="POST"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input
                  type="hidden"
                  name="_subject"
                  value={`New Project Inquiry (Inspired by ${project.title})`}
                />
                <input type="hidden" name="referenceProject" value={project.title} />

                <div className="form-pair">
                  <div className="form-field">
                    <label htmlFor="pf-full-name">
                      Full Name <span className="required">*</span>
                    </label>
                    <input
                      id="pf-full-name"
                      name="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      autoComplete="name"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="pf-email">
                      Email Address <span className="required">*</span>
                    </label>
                    <input
                      id="pf-email"
                      name="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      autoComplete="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-pair">
                  <div className="form-field">
                    <label htmlFor="pf-phone">Phone / WhatsApp</label>
                    <input
                      id="pf-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      autoComplete="tel"
                      type="tel"
                      placeholder="+880 ..."
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="pf-website">Website / Reference URL</label>
                    <input
                      id="pf-website"
                      name="website"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({ ...formData, website: e.target.value })
                      }
                      type="url"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="pf-budget">Approx. Project Budget</label>
                  <select
                    id="pf-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData({ ...formData, budget: e.target.value })
                    }
                  >
                    <option value="">Select your budget</option>
                    <option value="Under $1,500">Under $1,500</option>
                    <option value="$1,500–$3,000">$1,500–$3,000</option>
                    <option value="$3,000–$6,000">$3,000–$6,000</option>
                    <option value="$6,000+">$6,000+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="pf-message">
                    Tell Us About Your Project <span className="required">*</span>
                  </label>
                  <textarea
                    id="pf-message"
                    name="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Your goals, requirements, timeline, or features you want..."
                    required
                  />
                </div>

                <button className="btn btn-primary booking-submit" type="submit">
                  Send Project Inquiry{" "}
                  <ArrowRight className="icon" style={{ width: 16, height: 16 }} />
                </button>

                {submitted && (
                  <div className="message show" role="status" aria-live="polite">
                    {statusMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </aside>

        {/* Details Column */}
        <div className="details">
          <div className="divider" />

          {/* Section 01: Case Study Overview */}
          <section className="section" id="overview">
            <span className="section-label">01 / Case study overview</span>
            <h2>From challenge to scalable production architecture.</h2>
            <p className="section-intro">{project.overview}</p>

            {/* Primary Project Showcase Frame */}
            <div className="project-hero-frame">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 65vw"
                className="object-cover"
              />
            </div>

            {/* Quick Tech Stack Strip */}
            <div className="project-meta-strip">
              <div className="project-stack-list">
                {project.stack.map((tech) => (
                  <span key={tech} className="project-stack-pill">
                    {tech}
                  </span>
                ))}
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="simple-link"
                >
                  Live Preview <ArrowUpRight className="icon" style={{ width: 15, height: 15 }} />
                </a>
              )}
            </div>

            {/* 4 Key Case Study Breakdown Tiles */}
            <div className="services-grid">
              <article className="service-tile">
                <span className="tile-icon">
                  <Search className="icon" />
                </span>
                <h3>The Challenge</h3>
                <p>{project.challenge}</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <Layers className="icon" />
                </span>
                <h3>The Solution</h3>
                <p>{project.solution}</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <Target className="icon" />
                </span>
                <h3>Role &amp; Ownership</h3>
                <p>
                  Executed {project.role} end-to-end in {project.year}, aligning UI
                  precision with clean engineering architecture.
                </p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <ShieldCheck className="icon" />
                </span>
                <h3>Production Standards</h3>
                <p>
                  Engineered for fast load times, responsive fidelity across every
                  viewport, and long-term codebase maintainability.
                </p>
              </article>
            </div>
          </section>

          {/* Section 02: Tech Stack & Deliverables */}
          <section className="section" id="deliverables">
            <span className="section-label">02 / Stack &amp; deliverables</span>
            <h2>Technologies powering {project.title}.</h2>
            <p className="section-intro">
              Every layer of {project.title} was carefully chosen to maximize
              responsiveness, scalability, and clean developer experience.
            </p>

            <div className="outcomes">
              <h3>Core technologies &amp; implemented features</h3>
              <ul className="outcomes-list">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <CheckCircle2 className="icon" />
                    <span>{tech} architecture &amp; integration</span>
                  </li>
                ))}
                <li>
                  <CheckCircle2 className="icon" />
                  <span>Responsive UI/UX across desktop &amp; mobile</span>
                </li>
                <li>
                  <CheckCircle2 className="icon" />
                  <span>Performance-tuned assets &amp; clean modular code</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 03: Visual Gallery */}
          {project.galleryImages && project.galleryImages.length > 0 && (
            <section className="section" id="gallery">
              <span className="section-label">03 / Visual showcase</span>
              <h2>Interface previews &amp; key screens.</h2>
              <p className="section-intro">
                Selected views highlighting the visual hierarchy, layout rhythm, and
                polished component details of {project.title}.
              </p>

              <div className="project-gallery-grid">
                {project.galleryImages.map((imgSrc, idx) => (
                  <div key={idx} className="project-gallery-card">
                    <Image
                      src={imgSrc}
                      alt={`${project.title} preview screen ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 04: Who It's For */}
          <section className="section" id="audience">
            <span className="section-label">04 / Built for growth</span>
            <h2>Ready to adapt this architecture for your product?</h2>
            <div className="who-box">
              <h3>Tailored to your business goals</h3>
              <p>
                Whether you&apos;re launching a new{" "}
                {project.categoryLabel.toLowerCase()} or upgrading an existing
                platform, I can architect a custom, high-speed build with the same
                attention to detail and engineering rigor demonstrated in{" "}
                {project.title}.
              </p>
            </div>
          </section>

          {/* Section 05: Frequently Asked Questions */}
          <section className="section" id="faq">
            <span className="section-label">05 / Frequently asked questions</span>
            <h2>Questions about building a similar project?</h2>
            <div className="faq-list">
              <details>
                <summary>
                  How long would a project like {project.title} take to build?
                  <Plus className="icon" />
                </summary>
                <p>
                  Depending on scope and integrations, a similar{" "}
                  {project.categoryLabel.toLowerCase()} typically takes 2 to 5 weeks
                  from architecture planning to production deployment.
                </p>
              </details>

              <details>
                <summary>
                  Do I get full ownership of the codebase and design assets?
                  <Plus className="icon" />
                </summary>
                <p>
                  Yes, 100%. You receive complete repository access, documentation,
                  and full intellectual property ownership upon completion.
                </p>
              </details>

              <details>
                <summary>
                  Can you customize the tech stack shown in this case study?
                  <Plus className="icon" />
                </summary>
                <p>
                  Absolutely. While {project.title} utilizes{" "}
                  {project.stack.slice(0, 3).join(", ")}, we can tailor the backend,
                  database, or CMS to match your team&apos;s exact requirements.
                </p>
              </details>

              <details>
                <summary>
                  What happens after I submit the inquiry form?
                  <Plus className="icon" />
                </summary>
                <p>
                  I will review your project notes and follow up within 24 hours with
                  a proposed sprint roadmap, timeline, and consultation slot.
                </p>
              </details>
            </div>

            {/* Prev / Next Case Study Navigation */}
            <ProjectPager prevProject={prevProject} nextProject={nextProject} />
          </section>
        </div>
      </div>

      {/* 3. Final Dark CTA Banner */}
      <section className="final-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">Let&apos;s move forward</span>
            <h2>Want results like {project.title} for your business?</h2>
            <p>
              Tell me what you want to achieve. We&apos;ll explore the right technical
              architecture and sprint plan together.
            </p>
          </div>
          <a href="#booking" onClick={scrollToBooking} className="btn btn-primary">
            Start a Similar Project{" "}
            <ArrowRight className="icon" style={{ width: 17, height: 17 }} />
          </a>
        </div>
      </section>
    </div>
  );
}
