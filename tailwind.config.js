/**
 * Design tokens = the same names as hisba-erp (Nuxt UI semantic classes):
 * bg-default, bg-muted, bg-elevated, text-highlighted, text-muted, border-default, bg-primary/10…
 * Values are CSS variables set at runtime by ThemeProvider (vars() from THEME_COLORS),
 * so light/dark is one source of truth in src/constants/common/theme.ts.
 */
const token = name => `rgb(var(--c-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        page: token('page'),
        panel: token('panel'),
        primary: token('primary'),
        success: token('success'),
        warning: token('warning'),
        error: token('error'),
        gold: token('gold'),
        silver: token('silver'),
        bronze: token('bronze'),
      },
      backgroundColor: {
        default: token('bg'),
        muted: token('bg-muted'),
        elevated: token('bg-elevated'),
        accented: token('bg-accented'),
        inverted: token('text-highlighted'),
      },
      textColor: {
        default: token('text'),
        toned: token('text-toned'),
        muted: token('text-muted'),
        dimmed: token('text-dimmed'),
        highlighted: token('text-highlighted'),
        inverted: token('text-inverted'),
      },
      borderColor: {
        default: token('border'),
        muted: token('border-muted'),
        accented: token('bg-accented'),
      },
      fontSize: {
        display: ['28px', { lineHeight: '36px', letterSpacing: '-0.56px', fontWeight: '600' }],
        h1: ['24px', { lineHeight: '32px', letterSpacing: '-0.48px', fontWeight: '600' }],
        h2: ['18px', { lineHeight: '26px', fontWeight: '600' }],
        h3: ['15px', { lineHeight: '22px', fontWeight: '600' }],
        body: ['14px', { lineHeight: '20px' }],
        caption: ['12px', { lineHeight: '16px' }],
        overline: ['11px', { lineHeight: '16px', letterSpacing: '0.88px', fontWeight: '600' }],
      },
    },
  },
  plugins: [],
}
