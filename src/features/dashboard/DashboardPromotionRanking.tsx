import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseEmptyState, BasePanel, BaseSkeleton } from '~/components/base'
import { IconTag } from '~/components/icons'
import { DASHBOARD_RANKING_SKELETON_ROWS } from '~/constants/dashboard'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { DashboardPromotionRankingProps, DashboardRankingRow as RankingRow } from '~/types/dashboard'
import { orEmpty } from '~/utils/format'
import { DashboardRankingRow } from './DashboardRankingRow'

/** "Top promoters": marketplaces ranked by the share of products on sale; 1st–3rd in gold, silver, bronze rows */
export function DashboardPromotionRanking({ ranking, loading, onSelect }: DashboardPromotionRankingProps) {
  const { t } = useTranslation()
  const { formatPercent } = useNumberFormat()

  const rows: RankingRow[] = [...ranking]
    .sort((left, right) => left.rank - right.rank)
    .map(item => ({
      siteId: item.siteId,
      rank: item.rank,
      label: item.name ?? t('marketplaces.unnamed'),
      logoUrl: item.logoUrl,
      active: (item.onSaleProducts ?? 0) > 0,
      sharePercent: item.sharePercent,
      share: orEmpty(formatPercent(item.sharePercent)),
      discount: orEmpty(formatPercent(item.averageDiscountPercent)),
    }))

  function renderBody() {
    if (loading) {
      return Array.from({ length: DASHBOARD_RANKING_SKELETON_ROWS }, (_, index) => (
        <BaseSkeleton key={index} className="h-16 rounded-xl" />
      ))
    }

    if (!rows.length) {
      return <BaseEmptyState icon={IconTag} title={t('dashboard.empty.title')} description={t('dashboard.ranking.empty')} />
    }

    return rows.map(row => <DashboardRankingRow key={row.siteId} row={row} onSelect={onSelect} />)
  }

  return (
    <BasePanel title={t('dashboard.ranking.title')} bodyClassName="p-3">
      <View className="gap-2">{renderBody()}</View>
    </BasePanel>
  )
}
