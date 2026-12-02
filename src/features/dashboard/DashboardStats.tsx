import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseStat, BaseText } from '~/components/base'
import { IconArrowDown, IconArrowUp } from '~/components/icons'
import { DASHBOARD_STATS } from '~/constants/dashboard'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { DashboardStatId, DashboardStatsProps } from '~/types/dashboard'
import { orEmpty } from '~/utils/format'

/** KPI tiles, 2 per row (web: 1 → 2 → 4 columns) */
export function DashboardStats({ overview, loading }: DashboardStatsProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatInteger } = useNumberFormat()

  const values: Record<DashboardStatId, number | null | undefined> = {
    products: overview?.products,
    sites: overview?.sites,
    brands: overview?.brands,
    priceChanges: overview?.priceChanges?.total,
  }
  const priceChanges = overview?.priceChanges ?? null

  return (
    <View className="flex-row flex-wrap gap-3">
      {DASHBOARD_STATS.map(stat => (
        <BaseStat
          key={stat.id}
          className="min-w-[45%] flex-1"
          label={t(stat.labelKey)}
          value={orEmpty(formatInteger(values[stat.id]))}
          hint={t(stat.hintKey)}
          icon={stat.icon}
          loading={loading}
          hintContent={stat.id === 'priceChanges' && priceChanges
            ? (
                <>
                  <View className="flex-row items-center gap-0.5" accessible accessibilityLabel={`${t('dashboard.stats.priceUp')}: ${orEmpty(formatInteger(priceChanges.up))}`}>
                    <IconArrowUp size={13} color={colors.textHighlighted} strokeWidth={2.2} />
                    <BaseText variant="caption" tone="highlighted" className="font-medium">{orEmpty(formatInteger(priceChanges.up))}</BaseText>
                  </View>
                  <View className="flex-row items-center gap-0.5" accessible accessibilityLabel={`${t('dashboard.stats.priceDown')}: ${orEmpty(formatInteger(priceChanges.down))}`}>
                    <IconArrowDown size={13} color={colors.textHighlighted} strokeWidth={2.2} />
                    <BaseText variant="caption" tone="highlighted" className="font-medium">{orEmpty(formatInteger(priceChanges.down))}</BaseText>
                  </View>
                  <BaseText variant="caption" tone="dimmed" numberOfLines={1}>{t(stat.hintKey)}</BaseText>
                </>
              )
            : undefined}
        />
      ))}
    </View>
  )
}
