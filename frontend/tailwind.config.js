/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#11203A',
        ink: '#192233',
        brand: '#E41E2F',
        mist: '#F4F6F9',
        body: '#3A4556',
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '12px' },
      boxShadow: {
        card: '0 1px 2px rgba(17,32,58,0.04), 0 8px 24px -12px rgba(17,32,58,0.14)',
        lift: '0 2px 4px rgba(17,32,58,0.05), 0 18px 40px -16px rgba(17,32,58,0.22)',
      },
    },
  },
  plugins: [],
};
