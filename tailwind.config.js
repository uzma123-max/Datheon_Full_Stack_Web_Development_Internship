/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        head: ['"Bricolage Grotesque"', "Segoe UI", "system-ui", "sans-serif"],
        sans: ['"Instrument Sans"', "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
