"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Check,
  Target,
  Search,
  Layers,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Lock,
  Plus,
  Code2,
} from "lucide-react";
import { ServiceItem } from "../types/service.types";

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

function getServiceHeadline(service: ServiceItem): { main: string; highlight: string } {
  switch (service.slug) {
    case "web-development":
      return { main: "Built for modern speed.", highlight: "Engineered to scale." };
    case "ui-ux-design":
      return { main: "Intuitive visual interfaces.", highlight: "Delightful user journeys." };
    case "saas-products-development":
      return { main: "Multi-tenant cloud platforms.", highlight: "Built for growth." };
    case "mobile-app-development":
      return { main: "Fluid native performance.", highlight: "Built for iOS & Android." };
    case "custom-development":
      return { main: "Bespoke software architecture.", highlight: "Crafted with precision." };
    case "performance-core-web-vitals":
      return { main: "Sub-second load times.", highlight: "100/100 Lighthouse score." };
    case "system-architecture":
      return { main: "Resilient systems.", highlight: "Engineered for 99.99% uptime." };
    case "crm-platforms":
      return { main: "Automate your pipeline.", highlight: "Convert more leads." };
    case "hr-management-system":
      return { main: "Streamline operations.", highlight: "Empower your team." };
    case "ecommerce-solutions":
      return { main: "High-converting storefronts.", highlight: "Frictionless checkout." };
    case "api-cloud-integrations":
      return { main: "Connected ecosystems.", highlight: "Zero-latency APIs." };
    case "database-architecture":
      return { main: "Reliable data pipelines.", highlight: "Optimized for throughput." };
    case "devops-ci-cd":
      return { main: "Automated delivery pipelines.", highlight: "Deploy with confidence." };
    case "ai-automation-integration":
      return { main: "Intelligent agent workflows.", highlight: "Automate with AI." };
    default:
      return { main: `${service.title}.`, highlight: "Engineered with purpose." };
  }
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const headline = getServiceHeadline(service);
  const [minDate, setMinDate] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    budget: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setStatusMessage(
      `Thanks, ${formData.name.trim()}! Your consultation request for ${service.title} has been received. I will review your project details and get back to you within 24 hours.`
    );
    setSubmitted(true);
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
            <Link href="/services">Services</Link>
            <ChevronRight className="icon" />
            <strong>{service.title}</strong>
          </nav>
          <div className="page-title-row">
            <h2>Service details</h2>
            <span className="availability">
              <span />
              Available for sprint consultation
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Detail Grid (Hero + Sticky Booking Aside + Details Column) */}
      <div className="container detail-grid">
        
        {/* Hero Section */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow">{service.tag || service.category || "SERVICE OVERVIEW"}</div>
          
          <h1 id="hero-title">
            {headline.main} <span className="orange">{headline.highlight}</span>
          </h1>

          <p className="hero-lead">
            {service.overview || service.shortDesc}
          </p>

          <ul className="hero-points">
            <li>
              <CheckCircle2 className="icon" />
              <span>Tailored architecture & technical strategy</span>
            </li>
            <li>
              <CheckCircle2 className="icon" />
              <span>Production-ready codebase & QA testing</span>
            </li>
            <li>
              <CheckCircle2 className="icon" />
              <span>Dedicated sprint timeline & 30-day warranty</span>
            </li>
          </ul>

          <div className="hero-actions">
            <a href="#booking" onClick={scrollToBooking} className="btn btn-primary">
              Book This Service <ArrowRight className="icon" style={{ width: 17, height: 17 }} />
            </a>
            <a href="#overview" onClick={scrollToOverview} className="simple-link">
              Explore service details <ArrowRight className="icon" style={{ width: 16, height: 16 }} />
            </a>
          </div>

          {/* The Way We Approach Growth / Framework Flow */}
          <div className="framework" aria-label="Engineering framework">
            <div className="framework-head">
              <strong>THE WAY I APPROACH {service.title.toUpperCase()}</strong>
              <span>Built on the essentials</span>
            </div>
            <div className="framework-flow">
              <div className="framework-node">
                <span className="node-icon">
                  <Target className="icon" />
                </span>
                <span>
                  <b>Right architecture</b>
                  <small>Targeting & scoping</small>
                </span>
              </div>

              <ArrowRight className="icon flow-arrow" />

              <div className="framework-node">
                <span className="node-icon">
                  <Code2 className="icon" />
                </span>
                <span>
                  <b>Better experience</b>
                  <small>Clean code & UI</small>
                </span>
              </div>

              <ArrowRight className="icon flow-arrow" />

              <div className="framework-node">
                <span className="node-icon">
                  <TrendingUp className="icon" />
                </span>
                <span>
                  <b>Measurable results</b>
                  <small>Tracking & scale</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Booking Aside */}
        <aside className="booking-aside" id="booking" aria-label="Booking form">
          <div className="booking-sticky">
            <div className="booking-card">
              <div className="booking-kicker">Start your project</div>
              <h3>Let&apos;s discuss your goals.</h3>
              <p className="booking-subtitle">
                Share a few details and request a consultation about {service.title}.
              </p>

              <div className="booking-info">
                <CheckCircle2 className="icon" />
                <span>Service: {service.title}</span>
              </div>

              <form id="booking-form" onSubmit={handleSubmit}>
                <div className="form-pair">
                  <div className="form-field">
                    <label htmlFor="full-name">
                      Full Name <span className="required">*</span>
                    </label>
                    <input
                      id="full-name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      autoComplete="name"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">
                      Email Address <span className="required">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      autoComplete="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-pair">
                  <div className="form-field">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      autoComplete="tel"
                      type="tel"
                      placeholder="+880 ..."
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="website">Website / Project URL</label>
                    <input
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      type="url"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="budget">Approx. Project Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="">Select your budget</option>
                    <option value="Under $1,500">Under $1,500</option>
                    <option value="$1,500–$3,000">$1,500–$3,000</option>
                    <option value="$3,000–$6,000">$3,000–$6,000</option>
                    <option value="$6,000+">$6,000+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                <div className="form-pair">
                  <div className="form-field">
                    <label htmlFor="call-date">Preferred Date</label>
                    <input
                      id="call-date"
                      name="preferred_date"
                      type="date"
                      min={minDate}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="call-time">Preferred Time</label>
                    <select
                      id="call-time"
                      name="preferred_time"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    >
                      <option value="">Select a time</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message">
                    Tell Us About Your Project <span className="required">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your goals, requirements, timeline, or what you need help with..."
                    required
                  />
                </div>

                <button className="btn btn-primary booking-submit" type="submit">
                  Send Booking Request <ArrowRight className="icon" style={{ width: 16, height: 16 }} />
                </button>

                <p className="form-note">
                  <Lock className="icon" /> Confidential &amp; secure. I typically reply within 24 hours.
                </p>

                {submitted && (
                  <div className="message show" role="status" aria-live="polite">
                    {statusMessage}
                  </div>
                )}
              </form>
            </div>

            {/* Consultation Note */}
            <div className="consultation-note">
              <b>What we&apos;ll talk about</b>
              <ul>
                <li>
                  <Check className="icon" /> Your current product &amp; engineering goals
                </li>
                <li>
                  <Check className="icon" /> Architecture &amp; technical opportunities
                </li>
                <li>
                  <Check className="icon" /> Recommended timeline, scope &amp; next steps
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Details Column */}
        <div className="details">
          <div className="divider" />

          {/* Section 01: Service Overview */}
          <section className="section" id="overview">
            <span className="section-label">01 / Service overview</span>
            <h2>More than code. A complete engineering-focused service.</h2>
            <p className="section-intro">
              Successful digital products require more than just writing code. I bring together system architecture, clean modular design, high-performance optimization, and continuous delivery—so each milestone is aligned with your business objectives.
            </p>

            <div className="services-grid">
              <article className="service-tile">
                <span className="tile-icon">
                  <Search className="icon" />
                </span>
                <h3>Research &amp; Technical Strategy</h3>
                <p>Requirement analysis, tech stack evaluation, architectural roadmap, and planning based on your goals.</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <Layers className="icon" />
                </span>
                <h3>System Architecture &amp; Structure</h3>
                <p>Thoughtful component hierarchies, clean state management, and scalable databases built for long-term growth.</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <Target className="icon" />
                </span>
                <h3>UI/UX &amp; High-Fidelity Build</h3>
                <p>Translating user requirements into responsive, pixel-perfect interfaces engineered for seamless interactions.</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <BarChart3 className="icon" />
                </span>
                <h3>Performance &amp; Core Web Vitals</h3>
                <p>Sub-second load times, lightweight bundle sizes, SEO structure, and Lighthouse 100 benchmark optimization.</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <TrendingUp className="icon" />
                </span>
                <h3>Testing &amp; CI/CD Pipelines</h3>
                <p>Automated test suites, continuous staging deployments, and rigorous cross-browser quality assurance.</p>
              </article>

              <article className="service-tile">
                <span className="tile-icon">
                  <ShieldCheck className="icon" />
                </span>
                <h3>Production Launch &amp; Warranty</h3>
                <p>Zero-downtime deployment, security auditing, clear handover documentation, and 30-day post-launch support.</p>
              </article>
            </div>
          </section>

          {/* Section 02: What's Included */}
          <section className="section" id="deliverables">
            <span className="section-label">02 / What&apos;s included</span>
            <h2>A clearer picture of what you&apos;re getting.</h2>
            <p className="section-intro">
              The exact scope is tailored to your goals and product needs. A typical engagement includes the following core deliverables.
            </p>

            <div className="outcomes">
              <h3>Core service deliverables</h3>
              <ul className="outcomes-list">
                {service.deliverables && service.deliverables.length > 0 ? (
                  service.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 className="icon" />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>Custom responsive builds across all devices</span>
                    </li>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>Clean, maintainable production-ready codebase</span>
                    </li>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>Automated testing &amp; Lighthouse optimization</span>
                    </li>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>Deployment &amp; live production launch setup</span>
                    </li>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>30 days post-launch support &amp; warranty</span>
                    </li>
                    <li>
                      <CheckCircle2 className="icon" />
                      <span>Full repository handover &amp; 100% IP ownership</span>
                    </li>
                  </>
                )}
                {service.included &&
                  service.included.slice(0, 6 - (service.deliverables?.length || 0)).map((item, idx) => (
                    <li key={`inc-${idx}`}>
                      <CheckCircle2 className="icon" />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </section>

          {/* Section 03: Our Process */}
          <section className="section" id="process">
            <span className="section-label">03 / Our process</span>
            <h2>Simple process. Thoughtful execution.</h2>
            <p className="section-intro">
              I keep the workflow collaborative and transparent, with clear steps from understanding your vision to delivering scalable code.
            </p>

            <div className="process-list">
              <div className="process-item">
                <div className="step-number">01</div>
                <div className="step-copy">
                  <h3>Discovery &amp; audit</h3>
                  <p>
                    I learn about your product requirements, user journeys, existing codebase, and specific technical milestones.
                  </p>
                </div>
              </div>

              <div className="process-item">
                <div className="step-number">02</div>
                <div className="step-copy">
                  <h3>Strategy &amp; architecture</h3>
                  <p>
                    We define the component hierarchy, API schemas, design tokens, tech stack, and sprint deliverables.
                  </p>
                </div>
              </div>

              <div className="process-item">
                <div className="step-number">03</div>
                <div className="step-copy">
                  <h3>Build &amp; execution</h3>
                  <p>
                    I engineer clean, modular features in rapid agile sprints with frequent asynchronous check-ins and staging preview links.
                  </p>
                </div>
              </div>

              <div className="process-item">
                <div className="step-number">04</div>
                <div className="step-copy">
                  <h3>Measure &amp; improve</h3>
                  <p>
                    We audit performance, run automated tests, deploy to production, and fine-tune based on real-world usage and user feedback.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 04: Who It's For */}
          <section className="section" id="audience">
            <span className="section-label">04 / Who it&apos;s for</span>
            <h2>Built for businesses ready to scale with confidence.</h2>
            <div className="who-box">
              <h3>Whether you&apos;re starting fresh or improving an existing system</h3>
              <p>
                {service.bestFor ||
                  "This service is designed for startups, founders, and growing companies looking to build modern, high-performance digital products. I shape the technical architecture and sprint plan around your specific goals and timeline."}
              </p>
            </div>
          </section>

          {/* Section 05: Frequently Asked Questions */}
          <section className="section" id="faq">
            <span className="section-label">05 / Frequently asked questions</span>
            <h2>Questions before getting started?</h2>
            <div className="faq-list">
              <details>
                <summary>
                  What is the typical timeline for {service.title}?
                  <Plus className="icon" />
                </summary>
                <p>
                  Most sprint milestones and initial project deliverables are completed within 2 to 4 weeks. I work in focused agile sprints with clear weekly demos and staging preview links.
                </p>
              </details>

              <details>
                <summary>
                  Do I get full ownership of the codebase and assets?
                  <Plus className="icon" />
                </summary>
                <p>
                  Yes, 100%. You receive full intellectual property ownership of the source code, design assets, documentation, and configuration upon project completion.
                </p>
              </details>

              <details>
                <summary>
                  Can you integrate with our existing team or codebase?
                  <Plus className="icon" />
                </summary>
                <p>
                  Yes. I can integrate seamlessly into your existing team workflow via GitHub, Slack, and Jira, or operate as an end-to-end full-stack partner.
                </p>
              </details>

              <details>
                <summary>
                  What does post-launch support and warranty cover?
                  <Plus className="icon" />
                </summary>
                <p>
                  Every engagement includes 30 days of post-launch warranty, covering bug fixes, performance monitoring, and handover consultation to ensure a seamless transition.
                </p>
              </details>

              <details>
                <summary>
                  What happens after I submit the booking form?
                  <Plus className="icon" />
                </summary>
                <p>
                  I will review your project details and reach out within 24 hours to schedule an introductory discovery call, clarify questions, and share a tailored roadmap.
                </p>
              </details>
            </div>
          </section>
        </div>
      </div>

      {/* 3. Final CTA Banner */}
      <section className="final-cta">
        <div className="container cta-inner">
          <div>
            <span className="section-label">Let&apos;s move forward</span>
            <h2>Ready to build your next high-impact project?</h2>
            <p>Tell me what you want to achieve. We&apos;ll explore the right technical architecture and sprint plan together.</p>
          </div>
          <a href="#booking" onClick={scrollToBooking} className="btn btn-primary">
            Discuss Your Project <ArrowRight className="icon" style={{ width: 17, height: 17 }} />
          </a>
        </div>
      </section>
    </div>
  );
}

