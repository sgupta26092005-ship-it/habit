/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          900: '#5B21B6',
        },
        teal: {
          500: '#14B8A6',
        },
      },
    },
  },
  plugins: [],
}
