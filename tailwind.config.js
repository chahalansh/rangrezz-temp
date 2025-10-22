const { transform } = require('next/dist/build/swc');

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
        background: "var(--background)",
        foreground: "var(--foreground)",
        candle: '#feeebe',
      },
      fontFamily: {
        rye: ['Rye', 'cursive'],
        merriweather: ['Merriweather', 'serif'],
      },
      keyframes: {
        swing: {
          '0%, 100%': { transform: 'rotate(3deg)' },
          '50%': { transform: 'rotate(-3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(10)' },
          '50%': { transform: 'translateY(-20px)' },

        },
        fadeInUp: {
          '0%': {opacity: '0', transform:'translateY(20px)'},
          '100%': {opacity: '1', transform: 'translateY(0)'},
        }
      },
      animation:{
        float: 'float 2s ease-in-out infinite',
        fadeInUp: 'fadeInUp 8s ease-out forwards',
      }
    },
  },
  plugins: [],
};
