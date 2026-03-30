/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        body: ['"Manrope"', "sans-serif"]
      },
      colors: {
        champagne: "#f5e6c8",
        blush: "#f2c6b4",
        gold: "#d4af37",
        cocoa: "#3d2a1e",
        velvet: "#150f0d"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(212, 175, 55, 0.18)"
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(242,198,180,0.25), transparent 35%), radial-gradient(circle at top right, rgba(212,175,55,0.15), transparent 30%), linear-gradient(135deg, #120d0b 0%, #1f1612 50%, #120d0b 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        fadeSlide: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "10%, 35%": { opacity: "1", transform: "translateY(0px)" },
          "45%, 100%": { opacity: "0", transform: "translateY(-24px)" }
        },
        shine: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        fadeSlide: "fadeSlide 4s ease-in-out infinite",
        shine: "shine 3.2s linear infinite"
      }
    }
  },
  plugins: []
};
