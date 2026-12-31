/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1E3A8A',
          dark: '#0F2256',
          hover: '#172F6E',
          sky: '#8AB8FF',
          skyLight: '#EAF2FF',
          sand: '#EFE3CA',
          sandLight: '#F8F2E6',
          ink: '#0F172A',
        },
        navy: {
          DEFAULT: '#0F2256',
          light: '#1E3A8A',
          muted: '#334155',
        },
        ivory: '#FFFFFF',
        gold: {
          DEFAULT: '#1E3A8A',
          light: '#172F6E',
          soft: '#EAF2FF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04)',
        elevated: '0 10px 30px -12px rgba(15, 34, 86, 0.16)',
        dropdown: '0 16px 40px -8px rgba(15, 34, 86, 0.35)',
      },
    },
  },
  plugins: [],
};
