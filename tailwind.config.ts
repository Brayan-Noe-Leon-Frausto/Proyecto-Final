import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#16a34a',
          dark: '#14532d',
          hover: '#15803d',
        },
        accent: {
          DEFAULT: '#f97316',
          hover: '#ea580c',
        },
        surface: {
          DEFAULT: '#fafaf9',
          light: '#f5f5f4',
          dark: '#e7e5e4',
        },
        dark: {
          DEFAULT: '#292524',
          darker: '#1c1917',
        },
        error: {
          DEFAULT: '#dc2626',
        },
        success: {
          DEFAULT: '#16a34a',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
} satisfies Config