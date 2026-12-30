/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050505',
          darker: '#060816',
          dark: '#080B12',
          surface: '#0D1117',
          surface2: '#111827',
          surface3: '#151A22',
          card: 'rgba(13, 17, 23, 0.75)',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(0, 229, 255, 0.35)',
          green: '#22C55E',
          cyan: '#00E5FF',
          purple: '#8B5CF6',
          amber: '#F59E0B',
          danger: '#EF4444',
          fire: '#FF4500'
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 229, 255, 0.25)',
        'glow-green': '0 0 25px -5px rgba(34, 197, 94, 0.25)',
        'glow-purple': '0 0 25px -5px rgba(139, 92, 246, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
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
