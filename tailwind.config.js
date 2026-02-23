/**** @type {import('tailwindcss').Config} ****/
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        accent: "#38bdf8",
      },
      boxShadow: {
        glow: "0 0 20px rgba(56, 189, 248, 0.5)",
      }
    },
  },
  plugins: [],
};
