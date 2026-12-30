/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cigno: {
          blue: '#5ea8e8',
          violet: '#8b7cf6',
          gold: '#f2c14e',
          dark: '#050816',
          card: '#0a1026',
          light: '#f4f7ff',
        }
      },
      boxShadow: {
        cv: '0 24px 60px -24px rgba(0,0,0,0.75)',
      },
    },
  },
  plugins: [],
}
