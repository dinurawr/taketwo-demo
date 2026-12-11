import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Take2 brand palette
        green:   "#778D3F",  // green for text and accents on white
        pistachio: "#A3BA66", // accents and highlights
        blue:    "#181916",  // old "Two" blue, now ink
        orange:  "#181916",  // old accent, now ink
        ink:     "#181916",  // primary text and dark buttons
        oat:     "#F1EEE4",  // secondary backgrounds and cards
        muted:   "#6A6D68",  // graphite for secondary text
        "muted-light": "#777A75",
        "off-white": "#F1EEE4",
      },
      fontFamily: {
        // DM Sans everywhere (Take2 brand font). The other names point at it too.
        sans:    ["var(--font-dm)", "Arial", "sans-serif"],
        display: ["var(--font-dm)", "Arial", "sans-serif"],
        serif:   ["var(--font-dm)", "Arial", "sans-serif"],
        script:  ["var(--font-dm)", "Arial", "sans-serif"],
      },
      fontWeight: {
        // Brand weights stop at 400: "light" renders as regular
        thin: "400",
        extralight: "400",
        light: "400",
        extrabold: "700",
        black: "700",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
