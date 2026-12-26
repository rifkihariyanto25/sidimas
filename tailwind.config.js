/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Green and yellow come from the logo, sogan brown from Banyumas batik.
        daun: { 50: '#f3f7ed', 100: '#e2edd5', 300: '#b5d08f', 600: '#35701a', 700: '#295b12', 900: '#17330b' },
        kunyit: { DEFAULT: '#f0c235', dark: '#dcae1f' },
        sogan: { DEFAULT: '#5b3717', 50: '#f8f1e7', 300: '#cfae86' },
      },
      // Line heights for large headings that wrap to two lines.
      fontSize: { '5xl': ['3rem', '1.1'], '6xl': ['3.75rem', '1.05'] },
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'] },
    },
  },
}
