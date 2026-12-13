/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eefaf3',
          100: '#d7f2e3',
          200: '#b0e5cb',
          300: '#7dd3ae',
          400: '#43bb8d',
          500: '#009e60',
          600: '#00854f',
          700: '#066a42',
          800: '#0a5436',
          900: '#0a442d',
          950: '#03251a',
        },
        ink: {
          50: '#f4f8f6',
          100: '#e4eeea',
          200: '#c9ded7',
          300: '#a2c6bb',
          400: '#74a898',
          500: '#548b7b',
          600: '#3f6f62',
          700: '#355a50',
          800: '#2b4a42',
          900: '#12241e',
          950: '#081511',
        },
        accent: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffdfa8',
          300: '#ffc870',
          400: '#ffa63d',
          500: '#ff8a00',
          600: '#e06f00',
          700: '#b95602',
          800: '#944508',
          900: '#7a3a0c',
          950: '#451d04',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgb(8 21 17 / 0.06), 0 8px 24px rgb(8 21 17 / 0.05)',
      },
    },
  },
  plugins: [],
};
