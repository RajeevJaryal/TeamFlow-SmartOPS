/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0D0F14',
          50:  '#F5F5F7',
          100: '#E8E9EE',
          200: '#C8CAD4',
          300: '#9599A8',
          400: '#636880',
          500: '#3E4257',
          600: '#282C40',
          700: '#1A1D2E',
          800: '#0D0F1F',
          900: '#050610',
        },
        accent: {
          DEFAULT: '#7C5CFC',
          light:   '#A88DFF',
          dark:    '#5535D4',
        },
        jade: {
          DEFAULT: '#2ECC71',
          light:   '#55E88A',
          dark:    '#1A9E55',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light:   '#FCD34D',
          dark:    '#B45309',
        },
        rose: {
          DEFAULT: '#F43F5E',
          light:   '#FB7185',
          dark:    '#BE123C',
        },
      },
      animation: {
        'fade-in':   'fadeIn 0.3s ease-out',
        'slide-up':  'slideUp 0.4s ease-out',
        'scale-in':  'scaleIn 0.2s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
      },
      keyframes: {
        fadeIn:      { from: { opacity: 0 },                                 to: { opacity: 1 } },
        slideUp:     { from: { opacity: 0, transform: 'translateY(16px)' },  to: { opacity: 1, transform: 'translateY(0)' } },
        scaleIn:     { from: { opacity: 0, transform: 'scale(0.95)' },       to: { opacity: 1, transform: 'scale(1)' } },
        slideInLeft: { from: { opacity: 0, transform: 'translateX(-16px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
      },
      spacing: {
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
    },
  },
  plugins: [],
}