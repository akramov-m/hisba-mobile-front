import { IconMonitor, IconMoon, IconSun } from '~/components/icons'
import type { ColorScheme, LiquidColors, ThemeColors, ThemeOption, ThemePreference } from '~/types/common'

export const DEFAULT_THEME: ThemePreference = 'system'

export const THEME_OPTIONS: ThemeOption[] = [
  { value: 'system', labelKey: 'theme.system', icon: IconMonitor },
  { value: 'light', labelKey: 'theme.light', icon: IconSun },
  { value: 'dark', labelKey: 'theme.dark', icon: IconMoon },
]

/** Same tokens as hisba-erp main.css (primary "hisba" indigo, neutral zinc). Change colors only here. */
export const THEME_COLORS: Record<ColorScheme, ThemeColors> = {
  light: {
    page: '#ffffff',
    panel: '#ffffff',
    bg: '#ffffff',
    bgMuted: '#fafafa',
    bgElevated: '#f4f4f5',
    bgAccented: '#e4e4e7',
    border: '#e4e4e7',
    borderMuted: '#f4f4f5',
    text: '#3f3f46',
    textToned: '#52525b',
    textMuted: '#71717a',
    textDimmed: '#a1a1aa',
    textHighlighted: '#18181b',
    textInverted: '#ffffff',
    primary: '#6366f1',
    primarySoft: '#eef2ff',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    gold: '#d99a06',
    silver: '#8c96a6',
    bronze: '#b8743c',
    chart: ['#6366f1', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17'],
  },
  dark: {
    page: '#000000',
    panel: '#0f1014',
    bg: '#0f1014',
    bgMuted: '#15161b',
    bgElevated: '#191a20',
    bgAccented: '#22232a',
    border: '#23242b',
    borderMuted: '#1d1e24',
    text: '#e4e4e7',
    textToned: '#d4d4d8',
    textMuted: '#a1a1aa',
    textDimmed: '#71717a',
    textHighlighted: '#ffffff',
    textInverted: '#18181b',
    primary: '#818cf8',
    primarySoft: '#1e1b4b',
    success: '#4ade80',
    warning: '#fbbf24',
    error: '#f87171',
    gold: '#f2c14e',
    silver: '#c3cad6',
    bronze: '#d99a68',
    chart: ['#818cf8', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23'],
  },
}

/**
 * "Liquid glass" of the floating tab bar (web: --hisba-glass / --hisba-liquid-*).
 * The drop behind the active tab is colorless, like water: a clear lens (its own blur + a faint white fill),
 * a light rim, a gloss on the upper half, a soft shade at the bottom and a neutral shadow. Only the active icon is colored.
 */
export const LIQUID_COLORS: Record<ColorScheme, LiquidColors> = {
  light: {
    glass: 'rgba(255, 255, 255, 0.72)',
    fill: 'rgba(255, 255, 255, 0.35)',
    ring: 'rgba(255, 255, 255, 0.9)',
    highlight: 'rgba(255, 255, 255, 1)',
    gloss: 'rgba(255, 255, 255, 0.55)',
    shade: 'rgba(0, 0, 0, 0.04)',
    glow: 'rgba(0, 0, 0, 0.16)',
    shadow: 'rgba(0, 0, 0, 0.12)',
  },
  dark: {
    glass: 'rgba(15, 16, 20, 0.7)',
    fill: 'rgba(255, 255, 255, 0.08)',
    ring: 'rgba(255, 255, 255, 0.2)',
    highlight: 'rgba(255, 255, 255, 0.45)',
    gloss: 'rgba(255, 255, 255, 0.1)',
    shade: 'rgba(0, 0, 0, 0.25)',
    glow: 'rgba(0, 0, 0, 0.6)',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
}


/** ThemeColors key → CSS variable used by tailwind.config.js (`rgb(var(--c-<name>) / <alpha-value>)`) */
export const THEME_VARIABLES: Record<Exclude<keyof ThemeColors, 'chart' | 'primarySoft'>, string> = {
  page: '--c-page',
  panel: '--c-panel',
  bg: '--c-bg',
  bgMuted: '--c-bg-muted',
  bgElevated: '--c-bg-elevated',
  bgAccented: '--c-bg-accented',
  border: '--c-border',
  borderMuted: '--c-border-muted',
  text: '--c-text',
  textToned: '--c-text-toned',
  textMuted: '--c-text-muted',
  textDimmed: '--c-text-dimmed',
  textHighlighted: '--c-text-highlighted',
  textInverted: '--c-text-inverted',
  primary: '--c-primary',
  success: '--c-success',
  warning: '--c-warning',
  error: '--c-error',
  gold: '--c-gold',
  silver: '--c-silver',
  bronze: '--c-bronze',
}
