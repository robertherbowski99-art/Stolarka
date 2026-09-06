/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Bigger Forest Service — deep forest green + gold accent
        forest: {
          950: '#081C13',
          900: '#0D2818',
          800: '#122F1E',
          700: '#1B4332',
          600: '#245C40',
          500: '#2D6A4F',
          400: '#40916C',
        },
        gold: {
          400: '#FBBF24',
          500: '#F5A524',
          600: '#D97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'forest-radial':
          'radial-gradient(circle at 50% 0%, rgba(45,106,79,0.35), rgba(8,28,19,0) 60%)',
      },
    },
  },
  plugins: [],
}
