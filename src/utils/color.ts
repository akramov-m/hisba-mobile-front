/** '#6366f1' → '99 102 241' (the form `rgb(var(--x) / <alpha-value>)` needs) */
export function hexToRgbChannels(hex: string): string {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value
  const number = Number.parseInt(full, 16)
  return `${(number >> 16) & 255} ${(number >> 8) & 255} ${number & 255}`
}
