import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Paper surfaces, ink text, and one pen-blue accent.
        ava: {
          paper: '#F6F3EC',
          card: '#FDFCF8',
          raised: '#ECE7DC',
          navy: '#122C48',
          text: '#16202C',
          muted: '#4A535E',
          subtle: '#646A71',
          border: 'rgba(22, 32, 44, 0.12)',
          blue: '#1D4ED8',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
      },
      boxShadow: {
        sheet: '0 1px 2px rgba(22,32,44,0.05), 0 12px 32px rgba(22,32,44,0.08)',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
