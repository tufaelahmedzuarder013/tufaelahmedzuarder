import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", ".never-active-dark"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "rgb(var(--brand-bg) / <alpha-value>)",
          soft: "rgb(var(--brand-soft) / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          ink: "rgb(var(--brand-ink) / <alpha-value>)",
          ink2: "rgb(var(--brand-ink2) / <alpha-value>)",
          muted: "rgb(var(--brand-muted) / <alpha-value>)",
          muted2: "rgb(var(--brand-muted2) / <alpha-value>)",
          violet: "#7C3AED",
          indigo: "#4F46E5",
          blue: "#2563EB",
          pink: "#EC4899",
          cyan: "#06B6D4",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-aventa)",
          "'Aventa'",
          "var(--font-plus-jakarta-sans)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        heading: [
          "var(--font-orlean)",
          "'Orlean'",
          "var(--font-space-grotesk)",
          "sans-serif",
        ],
        orlean: ["var(--font-orlean)", "'Orlean'", "sans-serif"],
        aventa: ["var(--font-aventa)", "'Aventa'", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      letterSpacing: {
        tighter: "0.01em",
        tight: "0.03em",
        normal: "0.05em",
        wide: "0.08em",
        wider: "0.12em",
        widest: "0.18em",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #F75B00 0%, #EFC320 100%)",
        "radial-glow": "radial-gradient(circle at 50% 50%, rgba(247, 91, 0, 0.18), transparent 70%)",
      },
      boxShadow: {
        "brand-sm": "0 4px 18px -8px rgba(247, 91, 0, 0.25)",
        brand: "0 24px 60px -24px rgba(247, 91, 0, 0.28)",
        "brand-glow": "0 10px 30px -10px rgba(247, 91, 0, 0.55)",
      },
      animation: {
        shimmer: "shimmer 7s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 25s linear infinite",
        "marquee-left": "marquee-left 32s linear infinite",
        "marquee-right": "marquee-right 35s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-left": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
