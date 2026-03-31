import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx,mdx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        // These reference CSS custom properties set in the root layout.
        // Changing colors in src/config/business.ts automatically updates the
        // entire site — no need to touch Tailwind config.
        primary: {
          DEFAULT: "var(--color-primary)",
          light: "color-mix(in srgb, var(--color-primary) 15%, white)",
          dark: "color-mix(in srgb, var(--color-primary) 85%, black)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          light: "color-mix(in srgb, var(--color-secondary) 15%, white)",
          dark: "color-mix(in srgb, var(--color-secondary) 85%, black)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          light: "color-mix(in srgb, var(--color-accent) 15%, white)",
          dark: "color-mix(in srgb, var(--color-accent) 85%, black)",
        },
        dark: "var(--color-dark)",
        light: "var(--color-light)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
