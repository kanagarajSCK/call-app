/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        secondary: "#9333EA",
        background: "#0F172A",
        surface: "#1E293B",
        success: "#22C55E",
        danger: "#EF4444"
      }
    }
  },
  plugins: []
};

