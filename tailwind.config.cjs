/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
            colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          500: '#1D4E89',
          600: '#173f6f',
          700: '#142f57'
        },
        scholar: {
          50: '#fdf6e8',
          100: '#f8e5b6',
          200: '#f2d97e',
          500: '#F2C94C',
          600: '#d8b245',
          700: '#b7913d'
        },
        navy: {
          50: '#eef6ff',
          100: '#dce9ff',
          900: '#1A365D',
          950: '#12264a'
        }
      }
    }
  },
  plugins: []
};
