/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        horror: {
          dark: '#0a0a0a',
          red: '#8a0000',
          gray: '#2a2a2a',
          text: '#e0e0e0'
        }
      }
    },
  },
  plugins: [],
}
