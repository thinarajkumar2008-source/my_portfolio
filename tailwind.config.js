/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnightNavy: '#0F2238',
        deepNavy: '#0A1A2A',
        steelNavy: '#17324A',
        metallicGold: '#C9A24D',
        luxuryBlack: '#040307',
      },
      fontFamily: {
        display: ['"Sora"', '"Space Grotesk"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 32s linear infinite',
        'spin-reverse': 'spin 24s linear infinite reverse',
      },
    },
  },
  plugins: [],
};
