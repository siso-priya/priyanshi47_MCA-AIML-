/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', '"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#EDEAE2',
        ink: '#1E1E1E',
        muted: '#5D5A54',
        sticky: {
          yellow: '#FCE073',
          lavender: '#DFC5FE',
          mint: '#C4F4C7',
          sky: '#C4E5FF',
          pink: '#FFC8E2',
          peach: '#FFD4A3',
          lime: '#D7F28B',
          cream: '#FDF7E2',
        },
      },
      boxShadow: {
        note: '0 8px 24px -6px rgba(30, 30, 30, 0.12), 0 2px 6px -1px rgba(30, 30, 30, 0.06)',
        pill: '0 4px 16px rgba(30, 30, 30, 0.08)',
        cta: '0 3px 0 #1E1E1E',
        card: '0 14px 36px -12px rgba(30, 30, 30, 0.16)',
      },
    },
  },
  plugins: [],
};
