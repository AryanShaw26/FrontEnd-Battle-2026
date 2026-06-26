/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#114C5A",
        secondary: "#FFC801",
        accent: "#FF9932",
        light: "#F1F6F4",
        mint: "#D9E8E2",
        dark: "#172B36",
      },

      fontFamily: {
        heading: ["JetBrains Mono", "monospace"],
        body: ["Inter", "sans-serif"],
      },
    },
  },

  plugins: [],
};