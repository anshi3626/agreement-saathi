/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F5",
        ink: "#18181B",
        rule: "#E4E0D8",
        civic: "#1E3A5F",
        amber: "#B45309",
        crimson: "#9F1239",
      },
      fontFamily: {
        serif: ["Newsreader", "Noto Sans Devanagari", "serif"],
        sans: ["Inter", "Noto Sans Devanagari", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};