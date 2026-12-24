/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#050505',
        surface: '#0B0B0B',
        'surface-elevated': '#111111',
        borderline: '#1B1B1B',
        accent: '#F04416',
        'accent-hover': '#FF5526',
      },
      fontFamily: {
        poster: ['Anton', '"Barlow Condensed"', 'Impact', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Anton', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
