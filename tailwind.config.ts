import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Redesign brand system (mission-critical national health platform)
        brand: {
          green: "#0F7A45",
          red: "#D32F2F",
          amber: "#F59E0B",
          ink: "#0F172A",
          mist: "#F8FAFC",
        },
        // Ghana-inspired accents
        ghana: {
          red: "#CE1126",
          gold: "#FCD116",
          green: "#006B3F",
          black: "#000000",
        },
        // Emergency capacity status colours
        status: {
          red: "#DC2626",
          amber: "#EA580C",
          yellow: "#F59E0B",
          green: "#16A34A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
      },
      boxShadow: {
        // Shadows tinted to the ink hue, never pure black (design-skill rule).
        card: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.12)",
        lift: "0 18px 40px -18px rgba(15,23,42,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
