/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
    extend: {
      colors: {
        clay: {
          50: '#F5F0E8',
          100: '#E8DFD0',
          200: '#D4C4A8',
          300: '#B8A080',
          400: '#8B7355',
          500: '#6B5344',
          600: '#5A4538',
          700: '#4A2C2A',
          800: '#3A2220',
          900: '#2A1818',
        },
        celadon: {
          50: '#F0F7F5',
          100: '#E0EDE9',
          200: '#C0D9D2',
          300: '#9CC0B7',
          400: '#7BA098',
          500: '#5D857E',
          600: '#456963',
          700: '#33504B',
        },
        ochre: {
          300: '#E09060',
          400: '#D07840',
          500: '#B8602C',
          600: '#9A4E20',
          700: '#7A3E18',
        },
        ink: {
          50: '#F5F3F0',
          100: '#E8E4DF',
          200: '#D4CDC4',
          300: '#B5ABA0',
          400: '#8B8175',
          500: '#6A6156',
          600: '#524B41',
          700: '#3A3430',
          800: '#2A2420',
          900: '#1A1614',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'SimSun', 'serif'],
        sans: ['"Noto Sans SC"', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
        'fade-in-slow': 'fadeIn 1.5s ease-out forwards',
        'slow-reveal': 'slowReveal 2s ease-out forwards',
        'hover-lift': 'hoverLift 0.3s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowReveal: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hoverLift: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
};
