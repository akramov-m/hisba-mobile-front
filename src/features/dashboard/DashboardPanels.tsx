import { useTranslation } from 'react-i18next'
import { BaseEmptyState, BasePanel } from '~/components/base'
import { DASHBOARD_PANELS } from '~/constants/dashboard'

/** Chart panels. No endpoints yet, so each shows an empty state (same as web). */
export function DashboardPanels() {
  const { t } = useTranslation()

  return (
    <>
      {DASHBOARD_PANELS.map(panel => (
        <BasePanel key={panel.titleKey} title={t(panel.titleKey)} description={t(panel.descriptionKey)}>
          <BaseEmptyState icon={panel.icon} title={t('dashboard.empty.title')} description={t('dashboard.empty.description')} />
        </BasePanel>
      ))}
    </>
  )
}
