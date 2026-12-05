/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F4F7FB',
          100: '#E6ECF5',
          200: '#C5D2E6',
          700: '#1B427F',
          800: '#12305F',
          900: '#0B1F3F',
          950: '#071530',
        },
        gold: {
          100: '#F7EFD2',
          400: '#D9B84A',
          500: '#C9A227',
          600: '#A8841A',
          700: '#8A6D1F',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 31, 63, 0.06), 0 8px 24px -12px rgba(11, 31, 63, 0.18)',
        sheet: '0 2px 4px rgba(11, 31, 63, 0.08), 0 24px 48px -16px rgba(11, 31, 63, 0.3)',
      },
    },
  },
  plugins: [],
};
