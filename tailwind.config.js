/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "retro": {
          50: "#7F27FF",
          100: "#9F70FD",
          150: "#FDBF60",
          200: "#FF8911"
        },
        "background": {
          50: "#0a0e17",
          100: "#0f1625",
        },
        "primary": {
          50: "#f0f6ff",
          100: "#e0edff",
          200: "#b7d5ff",
          300: "#87b8ff",
          400: "#5696ff",
          500: "#2b7fff",
          600: "#0f5eff",
          700: "#0246d6",
          800: "#063baa",
          900: "#093481",
        },
        "accent": {
          50: "#f0f9ff",
          100: "#e0f4ff",
          200: "#b3e6ff",
          300: "#80d4ff",
          400: "#4dc2ff",
          500: "#0dacff",
          600: "#0099e6",
          700: "#0082c2",
          800: "#00709c",
          900: "#005b7a",
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}