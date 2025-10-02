/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hat: {
          blue: '#3B82F6',
          white: '#F1F5F9',
          green: '#10B981',
          yellow: '#FBBF24',
          black: '#1F2937',
          red: '#EF4444',
        },
      },
    },
  },
  plugins: [],
}
