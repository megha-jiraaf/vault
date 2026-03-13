/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'vault-blue': '#003975',
        'vault-gold': '#FFA400',
        'vault-slate': '#676E8B',
        'vault-bg': '#F4F6FA',
        'vault-dark': '#0A1628',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
