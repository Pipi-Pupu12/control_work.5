/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'botanic-dark': '#1a2421',
        'botanic-card': '#222e2a',
        'botanic-lime': '#c5e14b',
      },
    },
  },
  plugins: [],
}