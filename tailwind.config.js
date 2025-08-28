
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fragment: ["var(--font-fragment-mono)", "monospace"],
        manrope: ["var(--font-manrope)", "sans-serif"],
        modak: ["var(--font-modak)", "cursive"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
