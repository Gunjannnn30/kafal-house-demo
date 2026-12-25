import type { Config } from 'tailwindcss';

/* One type scale, one spacing scale, one palette. Defined here and in
   styles.css; nothing on the page picks a size outside these tokens. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        tint: 'var(--tint)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        'ink-3': 'var(--ink-3)',
        forest: 'var(--forest)',
        'forest-2': 'var(--forest-2)',
        clay: 'var(--clay)',
        gold: 'var(--gold)',
        line: 'var(--line)',
        'line-2': 'var(--line-2)',
      },
      fontFamily: {
        serif: 'var(--serif)',
        sans: 'var(--body)',
      },
      fontSize: {
        micro: ['var(--t-micro)', { lineHeight: '1', letterSpacing: '0.2em' }],
        sm: ['var(--t-sm)', { lineHeight: '1.6' }],
        base: ['var(--t-body)', { lineHeight: '1.68' }],
        lead: ['var(--t-lead)', { lineHeight: '1.55' }],
        h3: ['var(--t-h3)', { lineHeight: '1.18', letterSpacing: '-0.012em' }],
        h2: ['var(--t-h2)', { lineHeight: '1.02', letterSpacing: '-0.024em' }],
        display: ['var(--t-display)', { lineHeight: '0.92', letterSpacing: '-0.032em' }],
      },
      maxWidth: { shell: 'var(--maxw)', measure: '42ch', 'measure-wide': '58ch' },
      spacing: { section: 'var(--section-y)', gut: 'var(--gut)' },
      borderRadius: { panel: 'var(--r-panel)', pill: '999px' },
      transitionTimingFunction: { ease: 'var(--ease)', out: 'var(--ease-out)' },
    },
  },
  plugins: [],
} satisfies Config;
