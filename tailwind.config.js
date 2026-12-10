/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tasca: {
          black: '#1a1a1a',
          white: '#fdfbf7',
          beige: '#e8d8c8',
          warm: '#d4a373',
          darkbeige: '#c2a78b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}