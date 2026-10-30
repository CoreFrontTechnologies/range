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
        range: {
          charcoal: "#090A0C",
          obsidian: "#0E1015",
          surface: "#14171F",
          "surface-light": "#1C202B",
          border: "#242938",
          "border-subtle": "#1A1E29",
          "border-highlight": "#384157",
          ivory: "#F6F5F0",
          "ivory-dim": "#E6E4DD",
          "ivory-muted": "#CBC7BC",
          muted: "#8892A8",
          "muted-dark": "#50586C",
          lime: "#D2FF00",
          "lime-hover": "#E2FF38",
          "lime-dim": "#A4C700",
          "lime-subtle": "rgba(210, 255, 0, 0.08)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern": "linear-gradient(to right, #1A1E29 1px, transparent 1px), linear-gradient(to bottom, #1A1E29 1px, transparent 1px)",
      },
      boxShadow: {
        "lime-glow": "0 0 25px -5px rgba(210, 255, 0, 0.35)",
        "lime-glow-lg": "0 0 50px -10px rgba(210, 255, 0, 0.4)",
        "subtle-card": "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
