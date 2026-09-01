/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#05060D',
          card: '#0B0D18',
          cardHover: '#121526',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(168, 85, 247, 0.4)',
          purple: {
            DEFAULT: '#8B5CF6',
            light: '#A855F7',
            dark: '#6D28D9',
            glow: '#C084FC',
          },
          cyan: {
            DEFAULT: '#06B6D4',
            light: '#38BDF8',
            dark: '#0891B2',
            glow: '#67E8F9',
          },
          pink: '#EC4899',
          gray: {
            muted: '#64748B',
            text: '#94A3B8',
            light: '#E2E8F0',
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Syne"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'neon-purple': '0 0 25px -5px rgba(168, 85, 247, 0.45)',
        'neon-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.45)',
        'neon-combo': '0 0 35px -5px rgba(139, 92, 246, 0.35), 0 0 30px -10px rgba(6, 182, 212, 0.3)',
        'glow-button': '0 0 20px rgba(56, 189, 248, 0.5), 0 0 35px rgba(168, 85, 247, 0.3)',
        'card-glow': '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.07)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 70% 30%, rgba(139, 92, 246, 0.25) 0%, rgba(6, 182, 212, 0.15) 35%, transparent 70%)',
        'telegram-btn': 'linear-gradient(135deg, #0088cc 0%, #29b6f6 50%, #8B5CF6 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(168,85,247,0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 25px rgba(56,189,248,0.7))' },
        }
      }
    },
  },
  plugins: [],
}
