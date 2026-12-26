/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Hijau lereng Slamet, kuning kunyit, cokelat sogan batik, dan merah muda selendang lengger (hanya untuk tombol utama).
        daun: { 50: '#f1f8ea', 100: '#dcefd0', 300: '#a9d18a', 600: '#2a7338', 700: '#1d5b2c', 900: '#12331a' },
        kunyit: { DEFAULT: '#ffc629', dark: '#f0b010' },
        sogan: { DEFAULT: '#4f2410', 50: '#fff6e3', 300: '#dcae7a' },
        selendang: { DEFAULT: '#c4155c', dark: '#9c0d47' },
      },
      // Line heights for large headings that wrap to two lines.
      fontSize: { '5xl': ['3rem', '1.1'], '6xl': ['3.75rem', '1.05'] },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        judul: ['var(--font-judul)', 'Impact', 'sans-serif'],
      },
    },
  },
}
