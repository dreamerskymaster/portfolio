/**
 * Theme colours live in CSS variables (src/styles/theme.css) so light/dark is a
 * class switch. A bare `var(--primary)` has no alpha channel, so Tailwind
 * silently dropped every opacity-modified class (`bg-primary/10`,
 * `border-border/50`, ...). Wrapping the variable in color-mix with
 * `<alpha-value>` makes those classes compile while keeping hex tokens.
 */
const themeColor = (name) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

const systemSans = [
  '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Oxygen', 'Ubuntu',
  'Cantarell', '"Fira Sans"', '"Droid Sans"', '"Helvetica Neue"', 'system-ui', 'sans-serif',
];

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Body text has always rendered in the system stack; no web sans is loaded.
        sans: systemSans,
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      colors: {
        // CSS variable-based colors
        bg: themeColor('bg'),
        background: themeColor('bg'),
        fg: themeColor('fg'),
        muted: themeColor('muted'),
        primary: themeColor('primary'),
        'primary-contrast': themeColor('primary-contrast'),
        'accent-1': themeColor('accent-1'),
        'accent-2': themeColor('accent-2'),
        card: themeColor('card'),
        border: themeColor('border'),
        'muted-foreground': themeColor('muted-foreground'),
        foreground: themeColor('foreground'),
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '72ch',
            color: 'inherit',
            a: {
              color: '#3b82f6',
              '&:hover': {
                color: '#2563eb',
              },
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}


