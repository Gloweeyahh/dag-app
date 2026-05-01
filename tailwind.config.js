/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#2F6BFF',
        secondary: '#1E293B',
        accent: '#DCEFF9',
        background: '#F3F4F6',
        darkbg: '#0F172A',
        card: '#FFFFFF',
        darkcard: '#1E293B',
        muted: '#94A3B8',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

