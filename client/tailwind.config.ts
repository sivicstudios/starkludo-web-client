/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        game: "1px 1px #854D15",
      },
      animation: {
        flicker: "flicker .75s infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "25%": { opacity: "0.8" },
          "50%": { opacity: "0.75" },
          "75%": { opacity: "0.9" },
        },
      },
      colors: {
        "brown-600": "#734321",
        "brown-700": "#854D15",
        "beige-100": "#F5E4C3",
        "beige-300": "#E9C393",
      },
    },
  },
  plugins: [],
};

