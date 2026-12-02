import type { IconComponent } from './common'
import type { SitePromotionRank, SitesOverview } from './site'

export type DashboardStatId = 'products' | 'sites' | 'brands' | 'priceChanges'

export interface DashboardStat {
  id: DashboardStatId
  labelKey: string
  hintKey: string
  icon: IconComponent
}

export interface DashboardPanel {
  titleKey: string
  descriptionKey: string
  icon: IconComponent
}

export interface DashboardStatsProps {
  overview: SitesOverview | null
  loading: boolean
}

export interface DashboardPromotionRankingProps {
  ranking: SitePromotionRank[]
  loading: boolean
  onSelect: (siteId: string) => void
}

/** One marketplace of the ranking, ready to show */
export interface DashboardRankingRow {
  siteId: string
  rank: number
  label: string
  logoUrl: string | null
  /** has products on sale; inactive rows are dimmed */
  active: boolean
  sharePercent: number | null
  share: string
  discount: string
}

export type DashboardMedalRank = 1 | 2 | 3

/** Look of a medal row: tinted background + border, solid rank badge */
export interface DashboardMedalStyle {
  row: string
  badge: string
}

export interface DashboardRankingRowProps {
  row: DashboardRankingRow
  onSelect: (siteId: string) => void
}
