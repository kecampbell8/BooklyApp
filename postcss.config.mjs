/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
  daisyui: {
    themes: ["emerald", "dark", "retro", "acid"]
  }
};
export default config;