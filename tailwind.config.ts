import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'jrc-black':        '#080808',
        'jrc-surface-dark': '#111111',
        'jrc-bg-light':     '#f7f5f0',
        'jrc-bg-white':     '#ffffff',
        'jrc-border-light': '#e8e4dc',
        'jrc-text-dark':    '#111111',
        'jrc-text-muted':   '#999999',
        'jrc-text-light':   '#d8d4cc',
        'jrc-yellow':       '#f0b429',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
