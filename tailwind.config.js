/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0b0f",
        surface: "#15151b",
        accent: "#f5a623",
        textPrimary: "#ffffff",
        textSecondary: "#b3b3b3",
      },
    },
  },
  plugins: [],
}
