/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0B1120', 
        'brand-surface': '#1E293B',
        'brand-orange': '#F97316',
        'brand-purple': '#8B5CF6',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'], // Nanti import font ini di Nuxt Config
      }
    },
  },
  plugins: [],
}