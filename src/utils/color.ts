import type { BadgeColor } from '~/types/base'
import type { ThemeColors } from '~/types/common'

/** '#6366f1' → '99 102 241' (the form `rgb(var(--x) / <alpha-value>)` needs) */
export function hexToRgbChannels(hex: string): string {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value
  const number = Number.parseInt(full, 16)
  return `${(number >> 16) & 255} ${(number >> 8) & 255} ${number & 255}`
}

/** Raw color of a semantic color name (icons and other props that need a color value); neutral is muted text */
export function badgeColorValue(colors: ThemeColors, color: BadgeColor): string {
  return color === 'neutral' ? colors.textMuted : colors[color]
}
