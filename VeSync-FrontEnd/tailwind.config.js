/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 1. Add the keyframes
      keyframes: {
        fadeSlideIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      // 2. Name the animation class
      animation: {
        'fade-slide-in': 'fadeSlideIn 0.4s ease-out forwards',
      }
    },
  },
  plugins: [],
}