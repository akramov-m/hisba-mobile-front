import { useTranslation } from 'react-i18next'
import { BasePanel, BaseSegmented } from '~/components/base'
import { LOCALES } from '~/constants/common/locale'
import { useLocale } from '~/hooks/useLocale'

export function LocaleSection() {
  const { t } = useTranslation()
  const { locale, setLocale } = useLocale()

  return (
    <BasePanel title={t('locale.label')}>
      <BaseSegmented value={locale} onChange={setLocale} accessibilityLabel={t('locale.label')} options={LOCALES} />
    </BasePanel>
  )
}
