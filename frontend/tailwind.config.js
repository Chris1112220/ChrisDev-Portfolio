/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        page: "#0a0e14",
        surface: "#121822",
        "surface-2": "#18202b",
        line: "#243041",
        ink: "#e8eef5",
        muted: "#9aa8b8",
        accent: {
          DEFAULT: "#2dd4bf",
          hover: "#5eead4",
          dim: "#115e59",
        },
      },
      boxShadow: {
        card: "0 16px 40px -24px rgba(0, 0, 0, 0.75)",
        lift: "0 20px 48px -20px rgba(45, 212, 191, 0.16)",
      },
      letterSpacing: {
        tightish: "-0.03em",
      },
    },
  },
  plugins: [],
};
