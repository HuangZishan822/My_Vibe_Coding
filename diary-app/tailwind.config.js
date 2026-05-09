/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: {
          50: '#FFFDF7',
          100: '#FFF9E8',
          200: '#FFF3D1',
          300: '#FFEAB3',
          400: '#FFE094',
          500: '#F5D589',
          600: '#E8C576',
          700: '#D4A85C',
          800: '#B8924A',
          900: '#9A7840',
        },
        warm: {
          50: '#FAF8F5',
          100: '#F5F0E8',
          200: '#EBE1D1',
          300: '#DDD0B8',
          400: '#CBB99A',
          500: '#B8A27E',
          600: '#A68D6A',
          700: '#8A7458',
          800: '#6F5E48',
          900: '#5A4C3B',
        },
        accent: {
          pink: '#F4C7C7',
          blue: '#C7D9F4',
          green: '#C7F4D9',
          purple: '#D9C7F4',
          orange: '#F4D9C7',
        },
      },
      fontFamily: {
        serif: ['Noto Serif SC', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
