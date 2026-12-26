/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        coal: { 950: "#0A0A0A", 900: "#141414", 800: "#1E1E1E", 700: "#2C2C2C", 600: "#444444" },
        // `rust` is the orange for text on light backgrounds (passes contrast)
        brand: { orange: "#FF6A2B", amber: "#FF8F57", rust: "#B53C08", green: "#4ADE80", sky: "#5BB8F5" },
        mist: { 50: "#F7F7F6", 100: "#EFEFED", 200: "#DEDEDB" },
        body: { DEFAULT: "#262626", muted: "#555553", soft: "#CBCBC8" },
      },
      fontFamily: { sans: ['"Inter Variable"', "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"] },
      maxWidth: { wrap: "1240px" },
    },
  },
  plugins: [],
};
