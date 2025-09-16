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
        bg: 'hsl(0, 0%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(0, 0%, 10%)',
        'green-50': '#f0fdf4',
        'green-100': '#dcfce7',
        'green-500': '#22c55e',
        'green-600': '#16a34a',
        'green-700': '#15803d',
        'green-800': '#166534',
        'green-900': '#14532d',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 16px 40px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-eco': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}