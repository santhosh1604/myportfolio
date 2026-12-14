/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3F0E8',
        navy: {
          DEFAULT: '#101B29',
          deep: '#101B29',
          slate: '#26394B',
        },
        gold: '#D1B58A',
        beige: '#B9B4A8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(16, 27, 41, 0.14)',
        'editorial-dark': '0 24px 60px -18px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
