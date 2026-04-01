import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0c0f12",
          muted: "#3d4550",
          soft: "#8a929c",
        },
        paper: {
          DEFAULT: "#f6f3ee",
          warm: "#ebe6de",
          deep: "#dfd8cc",
        },
        accent: {
          DEFAULT: "#c45c26",
          hover: "#a34d20",
          soft: "#e8a882",
        },
        court: {
          DEFAULT: "#1a3d2e",
          light: "#2d5c47",
        },
      },
      fontFamily: {
        display: [
          "var(--font-space-grotesk)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "var(--font-space-grotesk)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.75rem,6vw,4.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.04em" },
        ],
        "display-lg": [
          "clamp(2rem,4vw,3rem)",
          { lineHeight: "1.12", letterSpacing: "-0.03em" },
        ],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      transitionDuration: {
        400: "400ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        shimmer: "shimmer 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
