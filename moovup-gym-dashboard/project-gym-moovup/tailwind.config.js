/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lady-moovup-primary': '#513a7e',
        'lady-moovup-secondary': '#ba2f60',
        'moovup-primary': '#226e91',
        'moovup-secondary': '#e17031',
        'power-gym-primary': '#e40613',
        'power-gym-secondary': '#000000',
      },
    },
  },
  plugins: [],
}


