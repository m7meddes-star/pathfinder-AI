/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          dark: 'hsl(222, 47%, 7%)',
          card: 'hsla(222, 47%, 10%, 0.7)',
        },
        cyan: {
          DEFAULT: 'hsl(199, 89%, 48%)',
          glow: 'hsla(199, 89%, 48%, 0.3)',
        },
        purple: {
          DEFAULT: 'hsl(258, 90%, 66%)',
          glow: 'hsla(258, 90%, 66%, 0.3)',
        },
        glass: {
          bg: 'hsla(222, 47%, 12%, 0.4)',
          border: 'hsla(217, 33%, 25%, 0.5)',
          edge: 'hsla(0, 0%, 100%, 0.05)',
        },
        text: {
          main: 'hsl(210, 40%, 98%)',
          muted: 'hsl(215, 25%, 72%)',
        }
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'fade-in': 'fadeIn 0.4s forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
