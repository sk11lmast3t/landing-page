module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0f1117',
          800: '#161b22',
          700: '#21262d',
        },
        blue: {
          accent: '#58a6ff',
          light: '#79c0ff',
        },
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
