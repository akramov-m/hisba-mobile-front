import { getLocales } from 'expo-localization'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '../../i18n/locales/en.json'
import ru from '../../i18n/locales/ru.json'
import uz from '../../i18n/locales/uz.json'
import { DEFAULT_LOCALE, LOCALES } from '~/constants/common/locale'
import type { LocaleCode } from '~/types/common'

export function isLocaleCode(value: string | null | undefined): value is LocaleCode {
  return LOCALES.some(option => option.value === value)
}

/** Device language if we support it, otherwise Uzbek */
export function deviceLocale(): LocaleCode {
  const code = getLocales()[0]?.languageCode
  return isLocaleCode(code) ? code : DEFAULT_LOCALE
}

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: deviceLocale(),
  fallbackLng: DEFAULT_LOCALE,
  interpolation: { escapeValue: false },
})

export default i18n
