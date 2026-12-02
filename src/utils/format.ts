/** Shown when a backend value is missing */
export const EMPTY_VALUE = '—'

export function orEmpty(value: string | null | undefined): string {
  return value ?? EMPTY_VALUE
}

export function initials(name: string | null | undefined): string {
  if (!name) return '?'
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() ?? '').join('') || '?'
}
