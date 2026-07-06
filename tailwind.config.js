/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dark mode + neonowa zieleń (spójne z landing page)
        base: '#0c0c0c', // tło główne
        base2: '#161616', // tło sekcji
        base3: '#1e1e1e', // nagłówek tabeli
        card: '#1a1a1a', // karty
        field: '#111111', // inputy
        line: '#2a2a2a', // obramowania
        ink: '#f5f5f5', // tekst główny
        muted: '#888888', // tekst pomocniczy
        muted2: '#555555', // placeholdery
        neon: '#4ade80', // akcent główny
        'neon-soft': 'rgba(74, 222, 128, 0.10)',
        'neon-line': 'rgba(74, 222, 128, 0.25)',
        'neon-hover': 'rgba(74, 222, 128, 0.15)',
        danger: '#f87171', // błędy walidacji
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        stepIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        stepIn: 'stepIn 200ms ease-out',
      },
    },
  },
  plugins: [],
}
