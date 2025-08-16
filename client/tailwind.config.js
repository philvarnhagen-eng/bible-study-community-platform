/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'biblical-blue': '#667eea',
        'biblical-purple': '#764ba2',
        'grace-green': '#48bb78',
        'prayer-gold': '#ecc94b',
      },
      fontFamily: {
        'scripture': ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}