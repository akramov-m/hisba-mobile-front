import { useTranslation } from 'react-i18next'
import { BasePanel, BaseSegmented } from '~/components/base'
import { THEME_OPTIONS } from '~/constants/common/theme'
import { useTheme } from '~/hooks/useTheme'

export function ThemeSection() {
  const { t } = useTranslation()
  const { preference, setPreference } = useTheme()

  return (
    <BasePanel title={t('theme.label')}>
      <BaseSegmented
        value={preference}
        onChange={setPreference}
        accessibilityLabel={t('theme.label')}
        options={THEME_OPTIONS.map(option => ({ value: option.value, label: t(option.labelKey), icon: option.icon }))}
      />
    </BasePanel>
  )
}
