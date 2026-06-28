import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ava: {
          navy: '#0A2540',
          blue: '#3B82F6',
          cyan: '#06B6D4',
          dark: '#0F172A',
          card: '#1E293B',
          border: '#334155',
          text: '#E2E8F0',
          muted: '#94A3B8',
          subtle: '#64748B',
          success: '#10B981',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #0A2540 0%, #0F172A 40%, #0A1628 70%, #0F172A 100%)',
        'cta-gradient':
          'linear-gradient(135deg, #0A2540 0%, #1E3A5C 50%, #0A2540 100%)',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.3)',
        'card-hover': '0 8px 40px rgba(59,130,246,0.15)',
        glow: '0 0 40px rgba(59,130,246,0.3)',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(59, 130, 246, 0.6)' },
        },
        'mesh-move': {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'mesh-move': 'mesh-move 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
