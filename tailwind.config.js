/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta drewna/brązu jako akcent
        wood: {
          50: '#faf6f1',
          100: '#f2e9df',
          200: '#e4d1bd',
          300: '#d1b190',
          400: '#bd8f63',
          500: '#a97544',
          600: '#8f5d38',
          700: '#734a30',
          800: '#5f3e2c',
          900: '#523628',
          950: '#2d1c14',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
