/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(142, 70%, 45%)',
        accent: 'hsl(37, 90%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        bg: 'hsl(0, 0%, 95%)',
        text: 'hsl(0, 0%, 10%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 16px 40px hsla(0, 0%, 0%, 0.2)',
      },
    },
  },
  plugins: [],
}