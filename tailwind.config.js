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
          border: '#404040',
          white: '#ffffff',
          beige: '#bdbdbd',
          gold: '#f5f5f5',
          goldhover: '#d4d4d4',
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