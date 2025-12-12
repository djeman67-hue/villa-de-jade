/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        animation: {
            'spin-slow': 'spin 20s linear infinite',
            'fadeIn': 'fadeIn 1s ease-out forwards',
            'fadeInUp': 'fadeInUp 1s ease-out forwards',
            'fadeInDown': 'fadeInDown 1s ease-out forwards',
        },
        keyframes: {
            fadeIn: {
                '0%': { opacity: '0' },
                '100%': { opacity: '1' },
            },
            fadeInUp: {
                '0%': { opacity: '0', transform: 'translateY(20px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            fadeInDown: {
                '0%': { opacity: '0', transform: 'translateY(-20px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
            }
        }
    },
  },
  plugins: [],
}