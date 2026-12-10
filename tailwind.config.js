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
          black: '#0a0a0a',
          darkgray: '#171717',
          card: '#1f1f1f',
          border: '#333333',
          white: '#f5f5f5',
          beige: '#d4c4b0',
          gold: '#cfa86e',
          goldhover: '#b88f54',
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