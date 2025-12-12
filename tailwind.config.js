/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // PROFESSIONAL BLUE-BLACK TONES
        dark: {
          DEFAULT: "#06080f",     // base background (blue-black)
          mid: "#0b0f17",         // section background
          light: "#11161f",       // card / surface tone
        },

        // BRAND ACCENT (green-teal)
        brand: {
          DEFAULT: "#22c1a6",
          dark: "#16a085",
        },

        // TEXT COLORS
        text: {
          primary: "#e6eef0",
          muted: "#9aa6ab",
        },
      },

      // subtle blur helper
      backdropBlur: {
        xs: "2px",
      },

      // small floating animation available globally
      keyframes: {
        floaty: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0px)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
