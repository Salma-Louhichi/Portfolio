import type { Config } from "tailwindcss";
import plugin from "tailwind-scrollbar";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // pink-tinted neutrals: every zinc-* class in the site uses these
        zinc: {
          50: "#fdf8fa",
          100: "#f9eff4",
          200: "#f0dde7",
          300: "#e3c8d6",
          400: "#b9a0ae",
          500: "#8a7180",
          600: "#685462",
          700: "#4f3f4a",
          800: "#33272f",
          900: "#21181e",
          950: "#120c10",
        },
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        border: "rgb(var(--border) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
      },
      // slightly larger than Tailwind's defaults (about +1px per step)
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.125rem" }],
        sm: ["0.9375rem", { lineHeight: "1.375rem" }],
        base: ["1.0625rem", { lineHeight: "1.625rem" }],
        lg: ["1.1875rem", { lineHeight: "1.75rem" }],
        xl: ["1.3125rem", { lineHeight: "1.875rem" }],
        "2xl": ["1.625rem", { lineHeight: "2.125rem" }],
        "3xl": ["2rem", { lineHeight: "2.375rem" }],
      },
      fontFamily: {
        "post-no-bills": ["var(--font-stick-no-bills)", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      animation: {
        "star-movement-bottom":
          "star-movement-bottom linear infinite alternate",
        "star-movement-top": "star-movement-top linear infinite alternate",
        "slide-gradient": "slide-gradient 10s linear infinite",
        "fade-in": "fade-in .2s ease-in forwards",
        "rotate": "rotate 2s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "star-movement-bottom": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(-100%, 0%)", opacity: "0" },
        },
        "star-movement-top": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(100%, 0%)", opacity: "0" },
        },
        "slide-gradient": {
          "0%": { transform: "translateX(0%)" },
          "50%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(180deg)" },
          "100%": { transform: "rotate(360deg)" },
        }
      },
      backgroundImage: (utils) => ({
        "grid-light": `repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(104, 84, 98, 0.08) 19px, rgba(104, 84, 98, 0.08) 20px, transparent 20px, transparent 39px, rgba(104, 84, 98, 0.08) 39px, rgba(104, 84, 98, 0.08) 40px),
        repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(104, 84, 98, 0.08) 19px, rgba(104, 84, 98, 0.08) 20px, transparent 20px, transparent 39px, rgba(104, 84, 98, 0.08) 39px, rgba(104, 84, 98, 0.08) 40px),
        radial-gradient(circle at 20px 20px, rgba(79, 63, 74, 0.12) 2px, transparent 2px),
        radial-gradient(circle at 40px 40px, rgba(79, 63, 74, 0.12) 2px, transparent 2px)`,
        "grid-dark": `repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(104, 84, 98, 0.08) 19px, rgba(104, 84, 98, 0.08) 20px, transparent 20px, transparent 39px, rgba(104, 84, 98, 0.08) 39px, rgba(104, 84, 98, 0.08) 40px),
        repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(104, 84, 98, 0.08) 19px, rgba(104, 84, 98, 0.08) 20px, transparent 20px, transparent 39px, rgba(104, 84, 98, 0.08) 39px, rgba(104, 84, 98, 0.08) 40px),
        radial-gradient(circle at 20px 20px, rgba(185, 160, 174, 0.15) 2px, transparent 2px),
        radial-gradient(circle at 40px 40px, rgba(185, 160, 174, 0.15) 2px, transparent 2px)`,
        "header-light-gradient": `linear-gradient(
          to right,
          ${utils.theme('colors.zinc.300')}60,    
          ${utils.theme('colors.zinc.400')}70,   
          ${utils.theme('colors.zinc.500')}80,   
          ${utils.theme('colors.zinc.600')}80,
          ${utils.theme('colors.zinc.600')}80,
          ${utils.theme('colors.zinc.500')}80,
          ${utils.theme('colors.zinc.400')}70,
          ${utils.theme('colors.zinc.300')}60
        )`,
        "header-dark-gradient": `linear-gradient(to right,
          rgba(104, 84, 98, 0.6),
          rgba(72, 72, 80, 0.58),
          rgba(79, 63, 74, 0.55),
          rgba(48, 48, 54, 0.52),
          rgba(51, 39, 47, 0.55),
          rgba(32, 32, 36, 0.58),
          rgba(51, 39, 47, 0.55),
          rgba(48, 48, 54, 0.52),
          rgba(79, 63, 74, 0.55),
          rgba(72, 72, 80, 0.58),
          rgba(104, 84, 98, 0.6)
        )`,
        "radial-slate-dark": `radial-gradient(circle at top right,
           ${utils.theme("colors.zinc.900")} 0%,
           ${utils.theme("colors.zinc.950")} 50%,
           rgb(10 6 8) 100%)`,
        "radial-slate-light": `radial-gradient(circle at top right,
           ${utils.theme("colors.white")} 0%,
           ${utils.theme("colors.zinc.50")} 50%,
           ${utils.theme("colors.zinc.100")} 100%)`,
      }),
    },
  },
  plugins: [plugin],
  safelist: ["md:w-[41.36vw]"],
} satisfies Config;
