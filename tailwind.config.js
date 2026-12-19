/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f6f5',
          100: '#e7e6e4',
          200: '#d1cfcb',
          300: '#b0aca5',
          400: '#8a857c',
          500: '#6b665e',
          600: '#4f4b45',
          700: '#3a3733',
          800: '#26241f',
          900: '#1a1815',
          950: '#100f0d',
        },
        gold: {
          50: '#fbf8f1',
          100: '#f5eedc',
          200: '#eadbb5',
          300: '#dcc286',
          400: '#cfa95f',
          500: '#c19443',
          600: '#a87a36',
          700: '#8a5f2e',
          800: '#714d2b',
          900: '#5e4126',
        },
        ivory: '#faf8f4',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 24px 60px -24px rgba(26, 24, 21, 0.28)',
        card: '0 10px 30px -12px rgba(26, 24, 21, 0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        'slow-zoom': { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.08)' } },
        'slide-in': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'slow-zoom': 'slow-zoom 18s ease-out both',
        'slide-in': 'slide-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
