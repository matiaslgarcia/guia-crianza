/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDF6EC',
          100: '#FBF3E7',
          200: '#F3E7D6',
          300: '#E9D8C2',
        },
        terracotta: {
          DEFAULT: '#C4705A',
          dark: '#A85A46',
          light: '#D98C77',
        },
        sage: {
          DEFAULT: '#8AA07E',
          dark: '#6F8564',
          light: '#A8BB9E',
        },
        warm: {
          800: '#5A4A3E',
          900: '#3E332C',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(62, 51, 44, 0.18)',
      },
    },
  },
  plugins: [],
}
