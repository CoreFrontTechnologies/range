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
          // Mailwright Light Theme Palette
          bg: "#FAF7F2",
          cream: "#FAF7F2",
          "cream-light": "#FDFBF7",
          "cream-dark": "#F3EDE2",
          charcoal: "#FAF7F2", // mapped for backward-compatibility with light theme
          obsidian: "#FFFFFF", // mapped to crisp white card surfaces
          surface: "#FFFFFF",
          "surface-cream": "#F5EFE6",
          "surface-light": "#EFE8DC",
          "surface-dark": "#161514", // dark showcase container (Mailwright style)
          border: "#E5DDD0",
          "border-subtle": "#EFE8DC",
          "border-highlight": "#D6CABB",
          "border-dark": "#2B2824",
          ivory: "#1C1917", // mapped to deep warm charcoal text
          "ivory-dim": "#44403C", // secondary text
          "ivory-muted": "#78716C",
          muted: "#78716C",
          "muted-dark": "#A8A29E",
          // Mailwright Terracotta / Burnt Orange Accent
          lime: "#B35022",
          "lime-hover": "#9B4119",
          "lime-dim": "#7E3312",
          "lime-subtle": "rgba(179, 80, 34, 0.08)",
          terracotta: "#B35022",
          "terracotta-hover": "#9B4119",
          "terracotta-light": "rgba(179, 80, 34, 0.08)",
          "terracotta-border": "rgba(179, 80, 34, 0.25)",
          // True dark for showcase components
          dark: "#161514",
          "dark-card": "#1E1C1A",
          "dark-border": "#2E2A26",
          "dark-text": "#FAF7F2",
          "dark-muted": "#9C948A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "Times New Roman", "serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgba(200, 185, 165, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(200, 185, 165, 0.25) 1px, transparent 1px)",
      },
      boxShadow: {
        "terracotta-sm": "0 2px 8px -2px rgba(179, 80, 34, 0.25)",
        "terracotta-md": "0 4px 16px -4px rgba(179, 80, 34, 0.35)",
        "subtle-card": "0 4px 20px -2px rgba(44, 38, 30, 0.06)",
        "elevated-card": "0 12px 36px -4px rgba(44, 38, 30, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
