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
          muted: '#3D4652',
          subtle: '#5A616A',
          border: 'rgba(22, 32, 44, 0.12)',
          blue: '#1D4ED8',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
        system: ['var(--font-system)', 'monospace'],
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
