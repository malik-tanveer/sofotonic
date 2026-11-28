/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#B8E3E9",
          secondary: "#93B1B5",
          accent: "#4F7C82",
          dark: "#0B2E33",
        },
      },
    },
  },
  plugins: [],
};
