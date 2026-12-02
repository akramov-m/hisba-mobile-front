import { useTranslation } from 'react-i18next'
import { MONTHS_SHORT } from '~/constants/common/date'

/** Date labels with translated month names (web: useDate) */
export function useDate() {
  const { t } = useTranslation()

  /** ISO instant → "2-dek" (this year) or "2-dek, 2025" */
  function formatDateShort(value: string | null | undefined): string | null {
    if (!value) return null
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return null
    const month = t(MONTHS_SHORT[date.getMonth()]?.labelKey ?? '')
    return date.getFullYear() === new Date().getFullYear()
      ? t('date.dayMonth', { day: date.getDate(), month })
      : t('date.dayMonthYear', { day: date.getDate(), month, year: date.getFullYear() })
  }

  return { formatDateShort }
}
