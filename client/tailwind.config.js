/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: '#00A99D',
          secondary: '#0077B6',
          accent: '#48CAE4',
          light: '#F0F9FF',
          dark: '#023E8A'
        }
      }
    },
  },
  plugins: [],
}
