/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#0F172A",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        info: "#0EA5E9",
        light: "#F8FAFC",
        dark: "#1E293B",
      },

      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,.08)",
      },

      borderRadius: {
        xl: "16px",
      },
    },
  },
  plugins: [],
};