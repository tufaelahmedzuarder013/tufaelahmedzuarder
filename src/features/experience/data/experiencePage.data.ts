export interface DetailedExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  mode: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface DomainExpertiseItem {
  title: string;
  metric: string;
  description: string;
  tags: string[];
}

export const DETAILED_EXPERIENCE: DetailedExperienceItem[] = [
  {
    id: "fullstack-freelance",
    period: "2023 — Present",
    role: "Lead Full-Stack Developer & Architect",
    organization: "Independent / Global Freelance",
    mode: "Remote • Worldwide",
    summary:
      "Designing and engineering production-grade SaaS platforms, high-conversion e-commerce storefronts, and custom web applications for international founders and teams.",
    highlights: [
      "Architected multi-tenant Next.js & TypeScript applications serving high-traffic production workloads with sub-second page transitions.",
      "Engineered end-to-end payment pipelines (Stripe, webhooks, subscription billing) and role-based access systems.",
      "Delivered 100/100 Core Web Vitals optimization and responsive UI/UX systems from Figma prototypes to live cloud deployments.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
  },
  {
    id: "frontend-agency",
    period: "2021 — 2023",
    role: "Frontend Developer",
    organization: "Digital Engineering Agency",
    mode: "Full-Time • Product Teams",
    summary:
      "Built modular React interfaces, integrated headless CMS architectures, and maintained reusable component libraries with 1:1 visual fidelity to design specifications.",
    highlights: [
      "Translated complex Figma design systems into accessible, reusable React and Redux Toolkit component architectures.",
      "Reduced initial bundle payloads and eliminated layout shifts across multi-brand marketing and analytics dashboards.",
      "Collaborated in agile sprints with backend engineers and product designers to ship weekly client milestones.",
    ],
    stack: ["React", "Redux Toolkit", "REST APIs", "GSAP", "Headless CMS", "SCSS"],
  },
  {
    id: "uiux-studio",
    period: "2019 — 2021",
    role: "UI / UX Designer & Junior Web Developer",
    organization: "Studio Collaborative",
    mode: "Studio • Design & Web",
    summary:
      "Crafted interactive wireframes, user flows, design tokens, and responsive frontends bridging visual craft with semantic web development.",
    highlights: [
      "Designed conversion-focused landing pages, SaaS onboarding flows, and mobile UI systems in Figma.",
      "Implemented responsive HTML5, CSS3, and modern JavaScript layouts tested across browsers and mobile viewports.",
      "Established consistent typography scales, spacing systems, and interactive micro-animations for client brands.",
    ],
    stack: ["Figma", "UI / UX Systems", "JavaScript", "HTML5 / CSS3", "Prototyping"],
  },
];

export const DOMAIN_EXPERTISE: DomainExpertiseItem[] = [
  {
    title: "SaaS & Multi-Tenant Systems",
    metric: "Scalable Core",
    description:
      "Role-based auth, tenant isolation, analytics dashboards, and Stripe subscription billing built for long-term product growth.",
    tags: ["Next.js App Router", "Auth & RBAC", "PostgreSQL"],
  },
  {
    title: "High-Speed E-Commerce",
    metric: "Sub-2s Checkout",
    description:
      "Custom headless storefronts with instant product filtering, smooth cart drawers, and conversion-focused mobile UX.",
    tags: ["Stripe Checkout", "Edge Caching", "Storefront API"],
  },
  {
    title: "Custom CRM & Internal Tools",
    metric: "Workflow Automation",
    description:
      "Bespoke pipelines, HR & operations portals, real-time notifications, and clean data tables tailored to business workflows.",
    tags: ["Node.js", "REST / WebSockets", "Clean UI"],
  },
  {
    title: "UI / UX & Design Systems",
    metric: "Pixel-Exact 1:1",
    description:
      "Design tokens, interactive Figma prototypes, motion choreography, and accessible React component libraries.",
    tags: ["Figma", "Framer Motion", "GSAP"],
  },
];
