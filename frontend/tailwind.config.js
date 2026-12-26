export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#080B14",
          900: "#0D1220",
          800: "#121A2A",
          700: "#172235",
        },
        line: "#263247",
        accent: {
          DEFAULT: "#7657F6",
          hover: "#6344E8",
          blue: "#3B82F6",
        },
        txt: {
          primary: "#F1F5F9",
          secondary: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Georgian"', "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};