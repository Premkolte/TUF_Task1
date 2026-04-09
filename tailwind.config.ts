import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        cream: {
          50: "#fdfcf8",
          100: "#faf7f0",
          200: "#f4edd9",
          300: "#ecdfc0",
          400: "#e0cc9e",
          500: "#d4b97c",
        },
        ink: {
          50: "#f5f4f0",
          100: "#e8e5de",
          200: "#c9c4b8",
          300: "#a8a196",
          400: "#7c7468",
          500: "#534d43",
          600: "#3d3830",
          700: "#2a261f",
          800: "#1a1812",
          900: "#0e0d0a",
        },
        sage: {
          50: "#f2f5f2",
          100: "#e1e9e0",
          200: "#c0d0be",
          300: "#9bb59a",
          400: "#729670",
          500: "#4e7a4c",
          600: "#3a5e39",
        },
        terracotta: {
          50: "#fdf2ef",
          100: "#fae0d8",
          200: "#f4bfaf",
          300: "#eb9682",
          400: "#df6c55",
          500: "#c94c32",
          600: "#a33826",
        },
      },
      animation: {
        "flip-in": "flipIn 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
        "flip-out": "flipOut 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
        "slide-up": "slideUp 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        "fade-in": "fadeIn 0.3s ease-out",
        "scale-in": "scaleIn 0.2s cubic-bezier(0.23, 1, 0.32, 1)",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        flipIn: {
          "0%": { transform: "rotateX(-15deg)", opacity: "0" },
          "100%": { transform: "rotateX(0)", opacity: "1" },
        },
        flipOut: {
          "0%": { transform: "rotateX(0)", opacity: "1" },
          "100%": { transform: "rotateX(15deg)", opacity: "0" },
        },
        slideUp: {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.92)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        calendar:
          "0 4px 6px -1px rgba(0,0,0,0.07), 0 20px 60px -10px rgba(0,0,0,0.12), 0 0 0 1px rgba(255,255,255,0.05)",
        "card-hover": "0 20px 60px -10px rgba(0,0,0,0.2)",
        pin: "0 2px 8px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
