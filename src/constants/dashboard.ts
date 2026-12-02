import { IconChartColumn, IconChartLine, IconPackage, IconStore, IconTag, IconTrendingUp } from '~/components/icons'
import type { DashboardMedalRank, DashboardMedalStyle, DashboardPanel, DashboardStat } from '~/types/dashboard'

export const DASHBOARD_STATS: DashboardStat[] = [
  { id: 'products', labelKey: 'dashboard.stats.products', hintKey: 'dashboard.stats.productsHint', icon: IconPackage },
  { id: 'sites', labelKey: 'dashboard.stats.marketplaces', hintKey: 'dashboard.stats.marketplacesHint', icon: IconStore },
  { id: 'brands', labelKey: 'dashboard.stats.brands', hintKey: 'dashboard.stats.brandsHint', icon: IconTag },
  { id: 'priceChanges', labelKey: 'dashboard.stats.priceChanges', hintKey: 'dashboard.stats.priceChangesHint', icon: IconTrendingUp },
]

/** Chart panels; no endpoint yet, they show an empty state */
export const DASHBOARD_PANELS: DashboardPanel[] = [
  { titleKey: 'dashboard.panels.priceTrend', descriptionKey: 'dashboard.panels.priceTrendHint', icon: IconChartLine },
  { titleKey: 'dashboard.panels.marketplaceShare', descriptionKey: 'dashboard.panels.marketplaceShareHint', icon: IconChartColumn },
  { titleKey: 'dashboard.panels.latestChanges', descriptionKey: 'dashboard.panels.latestChangesHint', icon: IconTrendingUp },
  { titleKey: 'dashboard.panels.topBrands', descriptionKey: 'dashboard.panels.topBrandsHint', icon: IconTag },
]

/** Rows while the ranking loads */
export const DASHBOARD_RANKING_SKELETON_ROWS = 5

/** 1st gold, 2nd silver, 3rd bronze; other places are plain rows */
export const DASHBOARD_MEDALS: Record<DashboardMedalRank, DashboardMedalStyle> = {
  1: { row: 'border-gold/40 bg-gold/15', badge: 'bg-gold' },
  2: { row: 'border-silver/40 bg-silver/15', badge: 'bg-silver' },
  3: { row: 'border-bronze/40 bg-bronze/15', badge: 'bg-bronze' },
}
