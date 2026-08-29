/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f2',
          100: '#ffe4e6',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          glow: '#ff2e63',
          accent: '#e50914'
        },
        dark: {
          bg: '#0a0d14',
          card: '#121824',
          hover: '#1a2332',
          border: '#1f293d',
          glass: 'rgba(15, 23, 42, 0.75)'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(225, 29, 72, 0.4)',
        'glow-lg': '0 0 35px -5px rgba(225, 29, 72, 0.6)',
        'card-hover': '0 20px 30px -10px rgba(0, 0, 0, 0.7)'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to top, rgba(10, 13, 20, 1) 0%, rgba(10, 13, 20, 0.6) 50%, rgba(10, 13, 20, 0.8) 100%)'
      }
    },
  },
  plugins: [],
}
