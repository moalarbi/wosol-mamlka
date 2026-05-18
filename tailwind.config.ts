import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx,mdx}",
    "./components/**/*.{ts,tsx,js,jsx,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // WOSOL Strategy Hub palette — single source of truth
        "navy-deep": "#041026",
        "navy-mid": "#16304E",
        "navy-light": "#1F466D",
        "beige-warm": "#EDE9E3",
        "beige-sand": "#D1C7BA",
        "white-soft": "#F6F4F1",
        "text-body": "#2a3a50",
        "text-light": "#6b7e92",
        "champagne": "#C4A875",
      },
      fontFamily: {
        sans: ["'IBM Plex Sans Arabic'", "system-ui", "sans-serif"],
        en: ["'Poppins'", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        executive: "0.18em",
        wider: "0.22em",
        widest: "0.28em",
        signature: "0.34em",
      },
      borderColor: {
        DEFAULT: "rgba(4, 16, 38, 0.10)",
        soft: "rgba(4, 16, 38, 0.06)",
      },
      boxShadow: {
        document: "0 8px 32px rgba(4, 16, 38, 0.08)",
        card: "0 4px 12px rgba(4, 16, 38, 0.05)",
        editorial: "0 24px 64px -16px rgba(4, 16, 38, 0.18)",
      },
      transitionTimingFunction: {
        "luxury-out": "cubic-bezier(0.22, 1, 0.36, 1)",
        "calm-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      animation: {
        "fade-up": "fadeUp 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "scale-in": "scaleIn 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
