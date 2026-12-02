import type { Promotion, PromotionSort } from './promotion'

export type PromotionDiscountFilter = 'all' | '10' | '30' | '50'

export interface PromotionSortOption {
  value: PromotionSort
  labelKey: string
}

export interface PromotionDiscountOption {
  value: PromotionDiscountFilter
  labelKey: string
}

export interface PromotionSiteChip {
  value: string
  label: string
  logoUrl?: string | null
}

export interface PromotionsFiltersProps {
  search: string
  onSearch: (value: string) => void
  siteId: string
  onSiteChange: (value: string) => void
  siteChips: PromotionSiteChip[]
  minDiscount: PromotionDiscountFilter
  onDiscountChange: (value: PromotionDiscountFilter) => void
  sort: PromotionSort
  onSortChange: (value: PromotionSort) => void
  /** "795 ta aksiya", or null while loading */
  countLabel: string | null
}

export interface PromotionCardProps {
  promotion: Promotion
  /** Open the product on the marketplace site */
  onOpen: (promotion: Promotion) => void
  /** Open the Hisba AI chat about this promotion */
  onAskAi: (promotion: Promotion) => void
}

