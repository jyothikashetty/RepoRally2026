/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAF9F6',
          cool: '#F8FAFC',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
          subtle: '#64748B',
        },
        teal: {
          medical: '#0D9488',
          deep: '#0F766E',
          soft: '#CCFBF1',
          mist: '#ECFDF5',
        },
        amber: {
          alert: '#D97706',
          soft: '#FEF3C7',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Telugu"',
          '"Noto Sans Devanagari"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      boxShadow: {
        calm: '0 8px 30px -12px rgba(15, 23, 42, 0.08)',
        card: '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 10px 25px -10px rgba(13, 148, 136, 0.08)',
      },
    },
  },
  plugins: [],
};
