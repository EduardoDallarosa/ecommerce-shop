/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3f0',
          100: '#e8e4dd',
          200: '#d1c9bb',
          300: '#baae99',
          400: '#a39377',
          500: '#8c7855',
          600: '#6f5f44',
          700: '#534733',
          800: '#383022',
          900: '#1c1811',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

