/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cinnabar': {
          50: '#fdf2f3',
          100: '#fde2e4',
          200: '#fcc7cc',
          300: '#f99ca4',
          400: '#f46571',
          500: '#C41E3A',
          600: '#b01a33',
          700: '#94152b',
          800: '#7a1326',
          900: '#681424',
        },
        'bamboo': {
          50: '#f5f8f2',
          100: '#e7efdf',
          200: '#d0dfc3',
          300: '#afc99a',
          400: '#7BA05B',
          500: '#5a823e',
          600: '#476830',
          700: '#395228',
          800: '#2f4323',
          900: '#28381f',
        },
        'rice': {
          50: '#FDFBF7',
          100: '#f8f4eb',
          200: '#efe7d4',
          300: '#e3d5b6',
          400: '#d4be92',
          500: '#c7a973',
          600: '#b99364',
          700: '#9a7753',
          800: '#7d6147',
          900: '#66503c',
        },
        'ink': {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#2D2D2D',
          900: '#1a1a1a',
        },
      },
      fontFamily: {
        'song': ['"Noto Serif SC"', 'SimSun', 'serif'],
        'hei': ['"Noto Sans SC"', 'SimHei', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(196, 30, 58, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(196, 30, 58, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
