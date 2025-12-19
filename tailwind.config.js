/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#04060d",
      },
      fontFamily: {
        sans: ["Sora", "Space Grotesk", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
