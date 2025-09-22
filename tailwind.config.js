/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#845be7',
          DEFAULT: '#0d6efd',
          dark: '#084298',
        },
      },
    },
  },
  darkMode : 'class', // or media
  plugins: [],
}

