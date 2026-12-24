/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#050505',
        surface: '#0C0C0C',
        'surface-elevated': '#121212',
        borderline: '#1E1E1E',
        accent: '#F04416',
        'accent-hover': '#FF5722',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.02em',
        widestMono: '0.16em',
      },
    },
  },
  plugins: [],
};
