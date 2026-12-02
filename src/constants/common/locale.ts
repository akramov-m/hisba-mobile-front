import type { LocaleCode, LocaleOption } from '~/types/common'

export const DEFAULT_LOCALE: LocaleCode = 'uz'

export const LOCALES: LocaleOption[] = [
  { value: 'uz', label: 'O\'zbekcha' },
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
]

/** Intl locale for number and date formatting */
export const INTL_LOCALE: Record<LocaleCode, string> = {
  uz: 'uz-UZ',
  ru: 'ru-RU',
  en: 'en-US',
}
