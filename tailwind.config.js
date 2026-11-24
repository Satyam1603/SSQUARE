/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071120',
          900: '#0B192C',
          800: '#1E3E62',
          700: '#274C77',
          600: '#3A6B9B',
        },
        gold: {
          600: '#B8860B',
          500: '#D4AF37',
          400: '#E5C158',
          300: '#F3E5AB',
          100: '#FCF8E3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
