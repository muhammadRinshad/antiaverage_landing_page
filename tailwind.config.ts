import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: "#FF7A00",
          light: "#FF9933",
          dim: "rgba(255,122,0,0.1)",
        },
        black: {
          DEFAULT: "#0C0C0C",
        },
        dark: {
          DEFAULT: "#141414",
          2: "#1A1A1A",
          3: "#222222",
        },
        white: {
          DEFAULT: "#F5F5F5",
        },
        gray: {
          DEFAULT: "#7A7A7A",
        },
      },
      fontFamily: {
        barlow: ["var(--font-barlow)", "sans-serif"],
        "barlow-condensed": ["var(--font-barlow-condensed)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.05" },
          "50%": { opacity: "0.12" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
