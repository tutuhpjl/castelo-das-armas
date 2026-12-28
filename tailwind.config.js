/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carvao: '#171614',
        'carvao-claro': '#211F1C',
        madeira: '#4A3324',
        couro: '#8A5A35',
        'verde-militar': '#46503A',
        latao: '#C58B39',
        'latao-claro': '#D9A55A',
        pergaminho: '#EFE8DA',
        'pergaminho-claro': '#F7F2E7',
      },
      fontFamily: {
        titulo: ['"Oswald"', 'sans-serif'],
        texto: ['"Source Sans 3"', 'sans-serif'],
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '2px',
      },
    },
  },
  plugins: [],
};
