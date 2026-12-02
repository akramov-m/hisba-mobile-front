import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseStat } from '~/components/base'
import { IconPackage, IconStore, IconTag, IconTrendingUp, IconTriangleAlert } from '~/components/icons'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { MarketplaceStatsProps } from '~/types/marketplaces'
import { cn } from '~/utils/cn'
import { orEmpty } from '~/utils/format'

export function MarketplaceStats({ dashboard, loading }: MarketplaceStatsProps) {
  const { t } = useTranslation()
  const { formatInteger, formatPercent, formatSignedDecimal } = useNumberFormat()

  const num = (value: number | null | undefined) => orEmpty(formatInteger(value))
  const pct = (value: number | null | undefined) => orEmpty(formatPercent(value))
  const changePp = formatSignedDecimal(dashboard?.averageDiscount?.changePp)
  const firstLoad = loading && !dashboard

  const stats = [
    { key: 'products', icon: IconPackage, label: t('marketplaces.stats.products'), value: num(dashboard?.products?.total), hint: `+${num(dashboard?.products?.added)} ${t('marketplaces.stats.productsAdded')}` },
    { key: 'onSale', icon: IconTag, label: t('marketplaces.stats.onSale'), value: num(dashboard?.onSale?.count), hint: `${pct(dashboard?.onSale?.sharePercent)} ${t('marketplaces.stats.onSaleShare')}` },
    {
      key: 'averageDiscount',
      icon: IconTag,
      label: t('marketplaces.stats.averageDiscount'),
      value: pct(dashboard?.averageDiscount?.percent),
      hint: changePp === null
        ? t('marketplaces.stats.averageDiscountNoChange')
        : `${t('marketplaces.stats.pp', { value: changePp })} ${t('marketplaces.stats.averageDiscountChange')}`,
    },
    { key: 'priceChanges', icon: IconTrendingUp, label: t('marketplaces.stats.priceChanges'), value: num(dashboard?.priceChanges?.total), hint: `↑ ${num(dashboard?.priceChanges?.up)} ${t('marketplaces.stats.priceUp')} · ↓ ${num(dashboard?.priceChanges?.down)} ${t('marketplaces.stats.priceDown')}` },
    { key: 'outOfStock', icon: IconTriangleAlert, label: t('marketplaces.stats.outOfStock'), value: num(dashboard?.outOfStock?.count), hint: `${pct(dashboard?.outOfStock?.sharePercent)} ${t('marketplaces.stats.outOfStockShare')}` },
    { key: 'brands', icon: IconStore, label: t('marketplaces.stats.brands'), value: num(dashboard?.brands?.total), hint: `+${num(dashboard?.brands?.added)} ${t('marketplaces.stats.brandsAdded')}` },
  ]

  return (
    <View className={cn('flex-row flex-wrap gap-3', loading && !firstLoad && 'opacity-60')}>
      {stats.map(({ key, ...stat }) => <BaseStat key={key} className="min-w-[45%] flex-1" loading={firstLoad} {...stat} />)}
    </View>
  )
}
