/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",          // CRA ka index.html public me hota hai
    "./src/**/*.{js,jsx,ts,tsx}",   // src ke andar sab files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

