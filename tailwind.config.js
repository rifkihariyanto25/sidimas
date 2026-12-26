/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
  // The pages rely on browser defaults and their own reset in globals.css.
  corePlugins: { preflight: false },
}

