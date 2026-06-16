// tailwind.config.js
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        portal: {
          sidebar: '#8a1538',   // dark maroon
          accent:  '#ffb81c',   // gold/yellow
          card:    '#00573f',   // dark green (enrolled subjects card)
          bg:      '#F2F0EB',   // cream background
          text:    '#1A1A1A',   // dark text
        }
      }
    }
  },
  plugins: []
}