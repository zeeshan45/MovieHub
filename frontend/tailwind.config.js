/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: "#0F1419",
          teal: "#1F2937",
          light: "#374151",
        },
        accent: {
          green: "#10B981",
        },
        background: "#0A0E27",
      },
    },
  },
  plugins: [],
};

