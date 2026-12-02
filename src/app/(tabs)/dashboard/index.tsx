import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { BaseAlert, BaseScreen } from '~/components/base'
import { IconCircleX } from '~/components/icons'
import { DashboardPanels } from '~/features/dashboard/DashboardPanels'
import { DashboardPromotionRanking } from '~/features/dashboard/DashboardPromotionRanking'
import { DashboardStats } from '~/features/dashboard/DashboardStats'
import { useApiError } from '~/hooks/useApiError'
import { useSiteQuery } from '~/rest/query/site/site.query'

/** Mobile version of hisba-erp /dashboard: KPI tiles, promotion ranking, chart panels */
export default function DashboardScreen() {
  const { t } = useTranslation()
  const { apiErrorMessage } = useApiError()
  const { useSiteOverviewQuery } = useSiteQuery()
  const overview = useSiteOverviewQuery()

  return (
    <BaseScreen refreshing={overview.isRefetching} onRefresh={() => overview.refetch()}>
      {overview.isError && !overview.data
        ? <BaseAlert icon={IconCircleX} color="error" title={t('dashboard.loadError')} description={apiErrorMessage(overview.error)} />
        : null}
      <DashboardStats overview={overview.data ?? null} loading={overview.isPending} />
      <DashboardPromotionRanking
        ranking={overview.data?.promotionRanking ?? []}
        loading={overview.isPending}
        onSelect={siteId => router.push({ pathname: '/marketplaces/[id]', params: { id: siteId } })}
      />
      <DashboardPanels />
    </BaseScreen>
  )
}
