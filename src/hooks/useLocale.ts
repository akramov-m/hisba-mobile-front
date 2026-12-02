import { useContext } from 'react'
import { INTL_LOCALE } from '~/constants/common/locale'
import { LocaleContext } from '~/providers/LocaleProvider'
import type { LocaleContextValue } from '~/types/common'

export function useLocale(): LocaleContextValue & { intlLocale: string } {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return { ...value, intlLocale: INTL_LOCALE[value.locale] }
}
