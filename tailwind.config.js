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
        guard: {
          950: '#0B0F17',
          900: '#111827',
          800: '#1F2937',
          orange: '#FF5500',
          emerald: '#10B981',
          amber: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
};
