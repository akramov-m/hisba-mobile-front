import type { DateRange } from '~/types/site'

function toIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** The last `days` days, today included, as local `{ from, to }` ISO dates */
export function lastDaysRange(days: number, now = new Date()): DateRange {
  const from = new Date(now)
  from.setDate(from.getDate() - (days - 1))
  return { from: toIsoDate(from), to: toIsoDate(now) }
}
