import { Stack, useLocalSearchParams } from 'expo-router'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BaseEmptyState, BasePanel, BaseScreen, BaseSegmented, BaseSkeleton } from '~/components/base'
import { LoadError } from '~/components/common/LoadError'
import { IconStore } from '~/components/icons'
import { DEFAULT_MARKETPLACE_PERIOD, MARKETPLACE_PERIODS } from '~/constants/marketplaces'
import { MarketplaceHeader } from '~/features/marketplaces/MarketplaceHeader'
import { MarketplacePromotionChart } from '~/features/marketplaces/MarketplacePromotionChart'
import { MarketplaceStats } from '~/features/marketplaces/MarketplaceStats'
import { useApiError } from '~/hooks/useApiError'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { MarketplacePeriod } from '~/types/marketplaces'
import { lastDaysRange } from '~/utils/date'

/** Page = orchestrator: route param, period, queries and loading/error guards. UI lives in features/marketplaces. */
export default function MarketplaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { t } = useTranslation()
  const { apiErrorMessage } = useApiError()
  const { useSiteListQuery, useSiteDashboardQuery } = useSiteQuery()
  const [period, setPeriod] = useState<MarketplacePeriod>(DEFAULT_MARKETPLACE_PERIOD)

  const sites = useSiteListQuery()
  const site = sites.data?.find(item => item.id === id) ?? null
  const range = useMemo(() => lastDaysRange(Number(period)), [period])
  const dashboard = useSiteDashboardQuery(site?.id ?? null, range)

  const title = site?.name ?? t('marketplaces.unnamed')

  if (sites.isPending) {
    return (
      <BaseScreen>
        <BaseSkeleton className="h-12 rounded-xl" />
        <BaseSkeleton className="h-60 rounded-xl" />
      </BaseScreen>
    )
  }

  if (sites.isError) {
    return (
      <BaseScreen>
        <LoadError title={t('marketplaces.loadError')} message={apiErrorMessage(sites.error)} onRetry={() => sites.refetch()} />
      </BaseScreen>
    )
  }

  if (!site) {
    return (
      <BaseScreen>
        <BasePanel>
          <BaseEmptyState icon={IconStore} title={t('marketplaces.notFound')} description={t('marketplaces.notFoundHint')} />
        </BasePanel>
      </BaseScreen>
    )
  }

  return (
    <BaseScreen refreshing={dashboard.isRefetching} onRefresh={() => dashboard.refetch()}>
      <Stack.Screen options={{ title }} />
      <MarketplaceHeader site={site} />
      <BaseSegmented
        value={period}
        onChange={setPeriod}
        accessibilityLabel={t('marketplaces.period')}
        options={MARKETPLACE_PERIODS.map(value => ({ value, label: t('marketplaces.periodDays', { count: Number(value) }) }))}
      />
      {dashboard.isError && !dashboard.data
        ? <LoadError title={t('marketplaces.loadDashboardError')} message={apiErrorMessage(dashboard.error)} onRetry={() => dashboard.refetch()} />
        : (
            <>
              <MarketplaceStats dashboard={dashboard.data} loading={dashboard.isFetching} />
              <MarketplacePromotionChart
                key={period}
                promotions={dashboard.data?.promotions ?? []}
                loading={dashboard.isFetching}
                dimmed={dashboard.isFetching && Boolean(dashboard.data)}
              />
            </>
          )}
    </BaseScreen>
  )
}
