/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflixBg: "#111111",
        netflixRed: "#E50914",
      },
    },
  },
  plugins: [],
}
