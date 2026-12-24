/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#081029",
        navy: { 900: "#0A1433", 800: "#0F1D4A", 700: "#16286A", 600: "#1E3A8A" },
        brand: { blue: "#2563EB", sky: "#5BB8F5", orange: "#FF6A00", amber: "#FF9A3D", green: "#4ADE80" },
        mist: { 50: "#F6F8FE", 100: "#EDF2FD", 200: "#DCE5FA" },
        body: { DEFAULT: "#1B2547", muted: "#46527A", soft: "#C9D3F0" },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: { wrap: "1200px" },
    },
  },
  plugins: [],
};
