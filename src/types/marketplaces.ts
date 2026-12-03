import type { Site, SiteDashboard, SitePromotionDay } from './site'

export type MarketplacePeriod = '7' | '30' | '90'

export interface MarketplaceListProps {
  sites: Site[]
  onSelect: (site: Site) => void
}

export interface MarketplaceStatsProps {
  dashboard: SiteDashboard | undefined
  loading: boolean
}

export interface MarketplaceHeaderProps {
  site: Site
}

export interface MarketplacePromotionChartProps {
  promotions: SitePromotionDay[]
  /** true while the first data of a period loads */
  loading: boolean
  /** the shown days are from the previous period while the new one loads */
  dimmed: boolean
}
