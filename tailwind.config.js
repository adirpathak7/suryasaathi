/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#facc15',
        secondary: '#16a34a',
        dark: '#1f2937',
        light: '#f9fafb',
        accent: '#f97316',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        solar: '0 20px 45px -20px rgba(31, 41, 55, 0.4)',
      },
    },
  },
  plugins: [],
}

