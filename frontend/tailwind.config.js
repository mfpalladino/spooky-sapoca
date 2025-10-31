/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spooky: {
          orange: '#FF6B35',
          purple: '#4A1A4A',
          blood: '#8B0000',
          dark: '#1A1A1A',
        }
      },
      fontFamily: {
        'gothic': ['serif'],
      }
    },
  },
  plugins: [],
}
