/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },

    screens: {
      xs: "450px",
      sm: "575px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      "2xl": "1400px",
    },
    extend: {
      fontFamily: {
        sans: ['"Montserrat"', "system-ui", "sans-serif"],
        body: ['"Montserrat"', "system-ui", "sans-serif"],
        display: ['"Supercharge Expanded"', '"Supercharge Expand"', "system-ui", "sans-serif"],
        names: ['"Supercharge Straight Expand"', "system-ui", "sans-serif"],
        straight: ['"Supercharge Straight"', "system-ui", "sans-serif"],
        spicy: ["'Spicy Sale'", "cursive", "sans-serif"],
        kelpt: ["'Kelpt A3'", "sans-serif"],
      },
      colors: {
        current: "currentColor",
        transparent: "transparent",
        white: "#FFFFFF",
        black: "#080807",
        dark: "#080807",
        primary: "#FFBA24",
        yellow: "#FFBA24",
        "yellow-light": "#FFD876",
        "yellow-pale": "#FFF0C8",
        "yellow-dark": "#CE8D00",
        "bg-color-dark": "#080807",
        "body-color": {
          DEFAULT: "#9E9A90",
          dark: "#9E9A90",
        },
        stroke: {
          stroke: "#E8E4DC",
          dark: "#1A1814",
        },
        gray: {
          ...colors.gray,
          dark: "#0E0D0B",
          light: "#F5F2EC",
        },
      },

      boxShadow: {
        signUp: "0px 5px 14px rgba(14, 10, 2, 0.36)",
        one: "0px 2px 6px rgba(14, 10, 2, 0.22)",
        two: "0px 6px 14px rgba(14, 10, 2, 0.28)",
        three: "0px 6px 18px rgba(14, 10, 2, 0.24)",
        sticky: "inset 0 -1px 0 0 rgba(14, 10, 2, 0.24)",
        "sticky-dark": "inset 0 -1px 0 0 rgba(255, 240, 200, 0.10)",
        "feature-2": "0px 10px 40px rgba(255, 186, 36, 0.14)",
        submit: "0px 6px 20px rgba(14, 10, 2, 0.32)",
        "submit-dark": "0px 6px 20px rgba(14, 10, 2, 0.38)",
        btn: "0px 2px 6px rgba(14, 10, 2, 0.28)",
        "btn-hover": "0px 4px 12px rgba(255, 168, 20, 0.24)",
        "btn-light": "0px 2px 6px rgba(14, 10, 2, 0.18)",
        glass: "0 12px 32px rgba(10, 7, 2, 0.48), inset 0 1px 0 rgba(255, 248, 232, 0.08)",
        "glass-strong": "0 22px 60px rgba(10, 7, 2, 0.56), inset 0 1px 0 rgba(255, 248, 232, 0.10)",
      },
      dropShadow: {
        three: "0px 5px 15px rgba(14, 10, 2, 0.28)",
      },
      backgroundImage: {
        "team": "url('/images/team/new_team_tint.png')",
        "dragon-grid":
          "linear-gradient(0deg, rgba(255, 250, 238, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 250, 238, 0.055) 1px, transparent 1px)",
        "triangle-mesh":
          "radial-gradient(ellipse 92% 80% at 50% 34%, rgba(8, 8, 7, 0.18) 0%, rgba(8, 8, 7, 0.34) 40%, rgba(8, 8, 7, 0.56) 68%, rgba(6, 6, 5, 0.84) 100%), url('/images/backgrounds/triangle-mesh-opt.webp')",
      },
    },
  },
  plugins: [],
};
