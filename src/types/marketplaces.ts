import type { Site, SiteDashboard } from './site'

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
