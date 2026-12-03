import { useMemo } from 'react'
import { useLocale } from './useLocale'

/** hisba-ai sends money and percents as decimal strings ("19000.00"); a number for display only */
function toNumber(value: number | string | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null
  const number = typeof value === 'string' ? Number(value) : value
  return Number.isFinite(number) ? number : null
}

/** Same helpers as web useNumberFormat. They return null for a missing value; the caller shows EMPTY_VALUE. */
export function useNumberFormat() {
  const { intlLocale } = useLocale()

  return useMemo(() => {
    const integer = new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 0 })
    const percent = new Intl.NumberFormat(intlLocale, { style: 'percent', maximumFractionDigits: 1 })
    const signedDecimal = new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 1, signDisplay: 'exceptZero' })
    const dateTime = new Intl.DateTimeFormat(intlLocale, { dateStyle: 'medium', timeStyle: 'short' })

    return {
      formatInteger: (value: number | null | undefined): string | null =>
        value === null || value === undefined ? null : integer.format(value),
      /** 35.1 → "35,1 %" (value is already in percent) */
      formatPercent: (value: number | null | undefined): string | null =>
        value === null || value === undefined ? null : percent.format(value / 100),
      /** Discount as a price change: 35 → "−35 %", −5 → "+5 %" (the price went up), 0 → "0 %" (web: formatDiscount) */
      formatDiscount: (value: number | null | undefined): string | null => {
        if (value === null || value === undefined) return null
        const text = percent.format(Math.abs(value) / 100)
        return value > 0 ? `−${text}` : value < 0 ? `+${text}` : text
      },
      formatSignedDecimal: (value: number | null | undefined): string | null =>
        value === null || value === undefined ? null : signedDecimal.format(value),
      /** "34.5" (hisba-ai decimal string) → "34,5 %" */
      formatDecimalPercent: (value: string | null | undefined): string | null => {
        const number = toNumber(value)
        return number === null ? null : percent.format(number / 100)
      },
      /** 99000 or "99000.00", 'UZS' → '99 000 UZS' (no fractions); falls back to a plain number for an unknown currency */
      formatMoney: (input: number | string | null | undefined, currency: string): string | null => {
        const value = toNumber(input)
        if (value === null) return null
        try {
          return new Intl.NumberFormat(intlLocale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value)
        }
        catch {
          return integer.format(value)
        }
      },
      /** ISO instant → "2 dek 2026, 17:05" */
      formatDateTime: (isoInstant: string | null | undefined): string | null =>
        isoInstant ? dateTime.format(new Date(isoInstant)) : null,
    }
  }, [intlLocale])
}
