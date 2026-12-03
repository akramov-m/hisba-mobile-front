import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseStat, BaseText } from '~/components/base'
import { IconArrowDown, IconArrowUp, IconCircleMinus, IconPackage, IconStore, IconTag, IconTrendingUp } from '~/components/icons'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { TextTone } from '~/types/base'
import type { MarketplaceStatsProps } from '~/types/marketplaces'
import { cn } from '~/utils/cn'
import { orEmpty } from '~/utils/format'

/**
 * The 6 KPI tiles of one marketplace (web: MarketplaceStats), 2 per row. Each hint leads with its number
 * (new items in green, out of stock in red, price rises / drops with arrows); previous data is dimmed while a new period loads.
 */
export function MarketplaceStats({ dashboard, loading }: MarketplaceStatsProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatInteger, formatPercent, formatSignedDecimal } = useNumberFormat()

  const num = (value: number | null | undefined) => orEmpty(formatInteger(value))
  const pct = (value: number | null | undefined) => orEmpty(formatPercent(value))
  const firstLoad = loading && !dashboard
  const changePp = formatSignedDecimal(dashboard?.averageDiscount?.changePp)

  /** "+12 new": the number in its tone, then the words */
  function hint(value: string, words: string, tone: TextTone = 'highlighted'): ReactNode {
    return (
      <>
        <BaseText variant="caption" tone={tone} className="font-semibold" style={{ fontVariant: ['tabular-nums'] }}>{value}</BaseText>
        <BaseText variant="caption" tone="dimmed" className="shrink" numberOfLines={1}>{words}</BaseText>
      </>
    )
  }

  const priceChanges = dashboard?.priceChanges
  const stats: { key: string, icon: typeof IconPackage, label: string, value: string, hintContent: ReactNode }[] = [
    {
      key: 'products',
      icon: IconPackage,
      label: t('marketplaces.stats.products'),
      value: num(dashboard?.products?.total),
      hintContent: hint(orEmpty(formatSignedDecimal(dashboard?.products?.added)), t('marketplaces.stats.productsAdded'), 'success'),
    },
    {
      key: 'onSale',
      icon: IconTag,
      label: t('marketplaces.stats.onSale'),
      value: num(dashboard?.onSale?.count),
      hintContent: hint(pct(dashboard?.onSale?.sharePercent), t('marketplaces.stats.onSaleShare')),
    },
    {
      key: 'averageDiscount',
      icon: IconTag,
      label: t('marketplaces.stats.averageDiscount'),
      value: pct(dashboard?.averageDiscount?.percent),
      hintContent: changePp === null
        ? <BaseText variant="caption" tone="dimmed" numberOfLines={2}>{t('marketplaces.stats.averageDiscountNoChange')}</BaseText>
        : hint(t('marketplaces.stats.pp', { value: changePp }), t('marketplaces.stats.averageDiscountChange')),
    },
    {
      key: 'priceChanges',
      icon: IconTrendingUp,
      label: t('marketplaces.stats.priceChanges'),
      value: num(priceChanges?.total),
      hintContent: (
        <>
          <View className="flex-row items-center gap-0.5" accessible accessibilityLabel={`${t('marketplaces.stats.priceUp')}: ${num(priceChanges?.up)}`}>
            <IconArrowUp size={13} color={colors.error} strokeWidth={2.4} />
            <BaseText variant="caption" tone="error" className="font-semibold" style={{ fontVariant: ['tabular-nums'] }}>{num(priceChanges?.up)}</BaseText>
          </View>
          <View className="flex-row items-center gap-0.5" accessible accessibilityLabel={`${t('marketplaces.stats.priceDown')}: ${num(priceChanges?.down)}`}>
            <IconArrowDown size={13} color={colors.success} strokeWidth={2.4} />
            <BaseText variant="caption" tone="success" className="font-semibold" style={{ fontVariant: ['tabular-nums'] }}>{num(priceChanges?.down)}</BaseText>
          </View>
        </>
      ),
    },
    {
      key: 'outOfStock',
      icon: IconCircleMinus,
      label: t('marketplaces.stats.outOfStock'),
      value: num(dashboard?.outOfStock?.count),
      hintContent: hint(pct(dashboard?.outOfStock?.sharePercent), t('marketplaces.stats.outOfStockShare'), (dashboard?.outOfStock?.count ?? 0) > 0 ? 'error' : 'highlighted'),
    },
    {
      key: 'brands',
      icon: IconStore,
      label: t('marketplaces.stats.brands'),
      value: num(dashboard?.brands?.total),
      hintContent: hint(orEmpty(formatSignedDecimal(dashboard?.brands?.added)), t('marketplaces.stats.brandsAdded'), 'success'),
    },
  ]

  return (
    <View className={cn('flex-row flex-wrap gap-3', loading && !firstLoad && 'opacity-60')}>
      {stats.map(({ key, ...stat }) => <BaseStat key={key} className="min-w-[45%] flex-1 basis-[45%]" loading={firstLoad} {...stat} />)}
    </View>
  )
}
