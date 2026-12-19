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
        card: '0 1px 2px rgba(17,32,58,0.04), 0 4px 12px -4px rgba(17,32,58,0.06), 0 16px 32px -16px rgba(17,32,58,0.12)',
        lift: '0 2px 4px rgba(17,32,58,0.05), 0 12px 24px -8px rgba(17,32,58,0.10), 0 32px 56px -24px rgba(17,32,58,0.28)',
      },
    },
  },
  plugins: [],
};
