/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wedding: {
          maroon: {
            DEFAULT: "#58111A",
            dark: "#3B080E",
            light: "#781B26",
            deep: "#400A11",
          },
          gold: {
            DEFAULT: "#D4AF37",
            light: "#F5E296",
            dark: "#AA820A",
            bright: "#FFD700",
            rose: "#E6C687",
          },
          red: {
            DEFAULT: "#8B0000",
            crimson: "#A91B1B",
          },
          cream: {
            DEFAULT: "#FFFDF5",
            dark: "#F9F3E3",
            card: "#FFF8EA",
          },
        },
      },
      fontFamily: {
        telugu: ['"Tiro Telugu"', '"Noto Serif Telugu"', 'serif'],
        heading: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Outfit"', '"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 25%, #B38728 50%, #FBF5B7 75%, #AA771C 100%)',
        'maroon-gradient': 'linear-gradient(180deg, #58111A 0%, #3B080E 100%)',
        'card-gradient': 'linear-gradient(135deg, #FFFDF5 0%, #FDF3DF 100%)',
      },
      boxShadow: {
        'gold': '0 4px 20px -2px rgba(212, 175, 55, 0.3)',
        'gold-lg': '0 10px 30px -4px rgba(212, 175, 55, 0.4)',
        'maroon': '0 10px 30px -4px rgba(59, 8, 14, 0.5)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s infinite alternate',
        'sway': 'sway 4s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%': { filter: 'drop-shadow(0 0 2px rgba(255, 215, 0, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.9))' },
        },
        sway: {
          '0%': { transform: 'rotate(-3deg)' },
          '100%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
