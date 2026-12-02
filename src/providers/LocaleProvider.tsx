import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LOCALE_STORAGE_KEY } from '~/constants/common/storage'
import i18n, { isLocaleCode } from '~/lib/i18n'
import { storage } from '~/lib/storage'
import type { LocaleCode, LocaleContextValue } from '~/types/common'

export const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(isLocaleCode(i18n.language) ? i18n.language : 'uz')

  useEffect(() => {
    storage.get(LOCALE_STORAGE_KEY).then((stored) => {
      if (isLocaleCode(stored)) {
        setLocaleState(stored)
        i18n.changeLanguage(stored)
      }
    })
  }, [])

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale: (next) => {
      setLocaleState(next)
      i18n.changeLanguage(next)
      storage.set(LOCALE_STORAGE_KEY, next)
    },
  }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
