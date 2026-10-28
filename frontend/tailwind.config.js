/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Dark mode follows <html data-theme="dark">, which main.jsx and useTheme.js set.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens (values live in src/index.css)
        paper: 'rgb(var(--paper) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        mute: 'rgb(var(--mute) / <alpha-value>)',
        cobalt: 'rgb(var(--cobalt) / <alpha-value>)',
        oncobalt: 'rgb(var(--on-cobalt) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        // Sticky-note pastels (same in light and dark, like real paper)
        marker: '#FFDE59',
        sky: '#A8D4FF',
        lilac: '#C9BBFF',
        mint: '#9BE5BA',
        blush: '#FFA8B8',
        navy: '#111B2E',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        'hard-sm': '2px 2px 0 0 rgb(var(--line))',
        hard: '4px 4px 0 0 rgb(var(--line))',
        'hard-lg': '7px 7px 0 0 rgb(var(--line))',
        focus: '3px 3px 0 0 rgb(var(--cobalt))',
      },
      // Individual transform properties (translate / scale / rotate) are used on purpose,
      // so entrance animations never fight with Tailwind's hover:rotate / hover:translate.
      keyframes: {
        pop: {
          '0%': { opacity: '0', scale: '0.92', translate: '0 10px' },
          '60%': { scale: '1.02' },
          '100%': { opacity: '1', scale: '1', translate: '0 0' },
        },
        rise: {
          from: { opacity: '0', translate: '0 14px' },
          to: { opacity: '1', translate: '0 0' },
        },
        'slide-down': {
          from: { opacity: '0', translate: '0 -8px' },
          to: { opacity: '1', translate: '0 0' },
        },
        wiggle: {
          '0%, 100%': { rotate: '-9deg' },
          '50%': { rotate: '9deg' },
        },
        stamp: {
          '0%': { opacity: '0', scale: '2.4', rotate: '-24deg' },
          '60%': { opacity: '1', scale: '0.92', rotate: '-8deg' },
          '100%': { opacity: '1', scale: '1', rotate: '-8deg' },
        },
        shake: {
          '0%, 100%': { translate: '0 0' },
          '25%': { translate: '-6px 0' },
          '75%': { translate: '6px 0' },
        },
        blink: { '50%': { opacity: '0' } },
        draw: { to: { strokeDashoffset: '0' } },
        bob: {
          '0%, 100%': { translate: '0 0' },
          '50%': { translate: '0 -7px' },
        },
      },
      animation: {
        pop: 'pop 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards',
        rise: 'rise 0.55s ease-out backwards',
        'slide-down': 'slide-down 0.25s ease-out backwards',
        wiggle: 'wiggle 0.5s ease-in-out 2',
        stamp: 'stamp 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.1) both',
        shake: 'shake 0.35s ease-in-out',
        blink: 'blink 1s steps(1) infinite',
        draw: 'draw 0.35s ease-out forwards',
        bob: 'bob 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
