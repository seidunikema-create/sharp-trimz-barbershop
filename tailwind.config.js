/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0A0A0A',
          800: '#111111',
          700: '#1A1A1A',
          600: '#242424',
        },
        gold: {
          300: '#F0DFA8',
          400: '#E6CE84',
          500: '#D4AF37',
          600: '#B8952E',
          700: '#96761F',
        },
        cream: {
          100: '#FAF6EE',
          200: '#F1EADC',
          300: '#E4D9C4',
          400: '#A8A195',
          500: '#6E6A61',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        'word-up': {
          '0%': { opacity: '0', transform: 'translateY(110%) rotate(3deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'zoom-pan': {
          '0%': { transform: 'scale(1.14) translateY(0)' },
          '100%': { transform: 'scale(1) translateY(0)' },
        },
        'frame-in': {
          '0%': { opacity: '0', transform: 'translateY(56px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(240%) skewX(-18deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'word-up': 'word-up 1.05s cubic-bezier(0.19, 1, 0.22, 1) both',
        marquee: 'marquee 28s linear infinite',
        'zoom-pan': 'zoom-pan 3.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'frame-in': 'frame-in 1.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s ease both',
        'fade-up': 'fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 1.4s ease',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
