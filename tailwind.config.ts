import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#050914",
        surface: {
          DEFAULT: "#0a1224",
          elevated: "#101b33",
          card: "rgba(10, 18, 36, 0.78)",
        },
        brand: {
          orange: "#3b82f6",
          amber: "#60a5fa",
          crimson: "#93c5fd",
          flame: "#60a5fa",
          blue: "#3b82f6",
          bright: "#60a5fa",
          light: "#93c5fd",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-ember": "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.16), transparent 70%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-orange": "0 0 35px -5px rgba(59, 130, 246, 0.38)",
        "glow-subtle": "0 0 25px -5px rgba(147, 197, 253, 0.12)",
        "inner-glow": "inset 0 1px 1px 0 rgba(147, 197, 253, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
