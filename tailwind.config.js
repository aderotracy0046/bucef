/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D32',
          50: '#f0f7f4',
          100: '#dceee6',
          200: '#bcded0',
          300: '#91c7b3',
          400: '#5fa991',
          500: '#3a8d73',
          600: '#26705b',
          700: '#197A58', // secondary emerald
          800: '#154e40',
          900: '#123D32', // primary forest green
          950: '#09211b',
        },
        emerald: {
          primary: '#197A58',
          deep: '#123D32',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#dfc285',
          dark: '#a8823b',
          muted: '#e8dbb8',
        },
        ivory: {
          DEFAULT: '#F8F6EF',
          light: '#fdfcf9',
          dark: '#ece8db',
        },
        charcoal: {
          DEFAULT: '#202824',
          light: '#2d3832',
          muted: '#404c45',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(18, 61, 50, 0.08)',
        'elevated': '0 20px 40px -15px rgba(18, 61, 50, 0.12)',
        'gold-glow': '0 0 25px rgba(198, 161, 91, 0.25)',
        'green-glow': '0 0 30px rgba(25, 122, 88, 0.2)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
