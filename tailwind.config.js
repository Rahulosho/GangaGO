/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F0F7F2',
          100: '#DCEBDF',
          200: '#B9D7C0',
          300: '#8BBB99',
          400: '#5C9972',
          500: '#3D7B54',
          600: '#2D6242',
          700: '#234E35',
          800: '#1B3D2A',
          900: '#122A1D',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F3ECDD',
          300: '#E7DAC2',
        },
        charcoal: {
          DEFAULT: '#22211E',
          soft: '#3A3833',
          light: '#57544D',
        },
        earth: {
          100: '#F0E6D8',
          300: '#D3B896',
          500: '#B08954',
          700: '#8A6A3E',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
