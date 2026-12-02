import { useTranslation } from 'react-i18next'
import { BaseScreen, BaseText } from '~/components/base'
import { LocaleSection } from '~/features/profile/LocaleSection'
import { ThemeSection } from '~/features/profile/ThemeSection'

/** App settings. The same sections are also in the profile (header icon); account lives only there. */
export default function SettingsScreen() {
  const { t } = useTranslation()

  return (
    <BaseScreen>
      <BaseText tone="muted">{t('settings.description')}</BaseText>
      <LocaleSection />
      <ThemeSection />
    </BaseScreen>
  )
}
