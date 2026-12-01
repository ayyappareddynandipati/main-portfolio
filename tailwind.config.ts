import type { Config } from 'tailwindcss';

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        deep: v('deep'),
        card: v('card'),
        raised: v('raised'),
        fg: v('fg'),
        'fg-2': v('fg-2'),
        'fg-3': v('fg-3'),
        accent: v('accent'),
        'accent-ink': v('accent-ink'),
        'on-accent': v('on-accent'),
        primary: v('primary'),
        'on-primary': v('on-primary'),
        positive: v('positive'),
        syn: {
          key: v('syn-key'),
          str: v('syn-str'),
          num: v('syn-num'),
          com: v('syn-com'),
          kw: v('syn-kw'),
        },
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        DEFAULT: '160ms',
      },
    },
  },
  plugins: [],
};

export default config;
