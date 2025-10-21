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
      },
      animation:{
        float: 'float 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
