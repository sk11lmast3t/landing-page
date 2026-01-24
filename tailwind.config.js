module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // White/light neutral backgrounds
        white: {
          base: '#fafafa',
          pure: '#ffffff',
          off: '#f8f8f8',
        },
        // Enterprise-safe orange accent (punctuation only)
        orange: {
          accent: '#f97316', // main accent
          hover: '#fb923c',  // muted hover
          light: '#fed7aa',  // light accent, used rarely
        },
        // Gray scale for text and borders
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb', // subtle dividers
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563', // secondary text
          700: '#374151',
          800: '#1f2933', // primary text per spec
          900: '#111827',
        },
      },
      spacing: {
        '128': '32rem',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
          },
        },
      },
    },
  },
  plugins: [],
}
