/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#070B14',
          secondary: '#0D1424',
          card: '#111C30',
          cardHover: '#16233d',
        },
        accent: {
          primary: '#42E8D8',
          secondary: '#8AF7EF',
          glow: 'rgba(66, 232, 216, 0.4)',
        },
        highlight: {
          purple: '#B7A4FF',
          glow: 'rgba(183, 164, 255, 0.35)',
        },
        content: {
          primary: '#FFFFFF',
          secondary: '#A6B2C8',
          muted: '#62728f',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 25px -5px rgba(66, 232, 216, 0.5), 0 0 10px -2px rgba(66, 232, 216, 0.3)',
        'neon-purple': '0 0 25px -5px rgba(183, 164, 255, 0.5), 0 0 10px -2px rgba(183, 164, 255, 0.3)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
