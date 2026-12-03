import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseBarChart, BaseEmptyState, BasePanel, BaseSkeleton, BaseText } from '~/components/base'
import { IconChartColumn } from '~/components/icons'
import { MARKETPLACE_CHART_HEIGHT } from '~/constants/marketplaces'
import { useDate } from '~/hooks/useDate'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { BaseChartPoint } from '~/types/base'
import type { MarketplacePromotionChartProps } from '~/types/marketplaces'
import { cn } from '~/utils/cn'
import { orEmpty } from '~/utils/format'

/**
 * "Promotion dynamics" (web: MarketplacePromotionChart): per day, products on sale (bars) and the average discount (line).
 * The selected day (the last one at first, tap a bar for another) is spelled out above the chart.
 */
export function MarketplacePromotionChart({ promotions, loading, dimmed }: MarketplacePromotionChartProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatInteger, formatPercent } = useNumberFormat()
  const { formatDateShort } = useDate()
  const [picked, setPicked] = useState<number | null>(null)

  const points: BaseChartPoint[] = promotions.map(day => ({ key: day.date, bar: day.onSaleProducts, line: day.averageDiscountPercent }))
  const hasData = promotions.some(day => (day.onSaleProducts ?? 0) > 0)
  const selectedIndex = Math.min(picked ?? points.length - 1, points.length - 1)
  const day = promotions[selectedIndex]

  function body() {
    if (loading && !promotions.length) {
      return (
        <View className="gap-4">
          <BaseSkeleton className="h-12 rounded-xl" />
          <BaseSkeleton className="h-56 rounded-xl" />
        </View>
      )
    }

    if (!hasData || !day) {
      return <BaseEmptyState icon={IconChartColumn} title={t('marketplaces.chart.empty')} description={t('marketplaces.chart.emptyHint')} />
    }

    const values = [
      { key: 'onSale', color: colors.chart[0] ?? colors.primary, label: t('marketplaces.chart.onSale'), value: orEmpty(formatInteger(day.onSaleProducts)) },
      { key: 'discount', color: colors.chart[1] ?? colors.warning, label: t('marketplaces.chart.discount'), value: orEmpty(formatPercent(day.averageDiscountPercent)) },
      { key: 'observed', color: null, label: t('marketplaces.chart.observed'), value: orEmpty(formatInteger(day.observedProducts)) },
    ]

    return (
      <View className={cn('gap-4', dimmed && 'opacity-60')}>
        <View className="gap-2.5 rounded-xl border border-default bg-elevated/50 p-3">
          <BaseText variant="overline" tone="muted">{orEmpty(formatDateShort(day.date))}</BaseText>
          <View className="flex-row gap-3">
            {values.map(item => (
              <View key={item.key} className="min-w-0 flex-1 gap-0.5">
                <View className="flex-row items-center gap-1.5">
                  {item.color ? <View className="size-2 rounded-full" style={{ backgroundColor: item.color }} /> : null}
                  <BaseText variant="caption" tone="muted" className="shrink" numberOfLines={1}>{item.label}</BaseText>
                </View>
                <BaseText variant="h3" numberOfLines={1} style={{ fontVariant: ['tabular-nums'] }}>{item.value}</BaseText>
              </View>
            ))}
          </View>
        </View>

        <BaseBarChart
          points={points}
          selectedIndex={selectedIndex}
          onSelect={setPicked}
          formatBar={value => orEmpty(formatInteger(value))}
          formatLine={value => orEmpty(formatPercent(value))}
          formatX={point => orEmpty(formatDateShort(point.key))}
          accessibilityLabel={t('marketplaces.chart.title')}
          height={MARKETPLACE_CHART_HEIGHT}
        />
      </View>
    )
  }

  return <BasePanel title={t('marketplaces.chart.title')}>{body()}</BasePanel>
}
