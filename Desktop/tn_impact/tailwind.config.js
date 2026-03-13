/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        hospital: {
          50: '#f4f9ff',
          100: '#eaf3ff',
          200: '#c8e0ff',
          500: '#1677c8',
          600: '#0f5ea0',
          700: '#0b497d',
        },
      },
      boxShadow: {
        soft: '0 12px 24px rgba(15, 94, 160, 0.08)',
      },
    },
  },
  plugins: [],
}

