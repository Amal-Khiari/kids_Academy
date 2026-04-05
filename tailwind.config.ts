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
        peach: {
          DEFAULT: "#E59A9A",
          light: "#F2C4C4",
          dark: "#C97878",
          50: "#FDF5F5",
          100: "#FAEAEA",
          200: "#F2C4C4",
          300: "#E59A9A",
          400: "#D87070",
          500: "#C95050",
        },
        teal: {
          DEFAULT: "#7FB3BC",
          light: "#A8D0D6",
          dark: "#5A9AA5",
          50: "#F0F7F8",
          100: "#E0EFF1",
          200: "#B8D8DE",
          300: "#7FB3BC",
          400: "#5A9AA5",
          500: "#3D7D87",
        },
        gold: {
          DEFAULT: "#DCAE6D",
          light: "#E8C99A",
          dark: "#C49545",
          50: "#FBF6EE",
          100: "#F5E9D3",
          200: "#E8C99A",
          300: "#DCAE6D",
          400: "#C49545",
          500: "#A67C30",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-soft": "bounce-soft 2s ease-in-out infinite",
        "slide-up": "slide-up 0.5s ease-out",
        "slide-down": "slide-down 0.3s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "scale-in": "scale-in 0.3s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(229, 154, 154, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(229, 154, 154, 0.6), 0 0 40px rgba(127, 179, 188, 0.3)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "glass": "0 8px 32px rgba(0, 0, 0, 0.06)",
        "glass-lg": "0 16px 48px rgba(0, 0, 0, 0.08)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.12)",
        "peach": "0 4px 24px rgba(229, 154, 154, 0.3)",
        "teal": "0 4px 24px rgba(127, 179, 188, 0.3)",
        "gold": "0 4px 24px rgba(220, 174, 109, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
