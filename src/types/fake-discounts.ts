import type { BadgeColor } from './base'
import type { IconComponent } from './common'
import type { FakeDiscount, FakeDiscountStatus, FakeDiscountType } from './fake-discount'

export type FakeDiscountStatusFilter = FakeDiscountStatus | 'all'

export type FakeDiscountTypeFilter = FakeDiscountType | 'all'

export interface FakeDiscountStatusOption {
  value: FakeDiscountStatusFilter
  labelKey: string
}

export interface FakeDiscountTypeOption {
  value: FakeDiscountTypeFilter
  labelKey: string
}

export interface FakeDiscountTypeStyle {
  labelKey: string
  color: BadgeColor
}

export interface FakeDiscountStatusStyle {
  labelKey: string
  color: BadgeColor
  icon: IconComponent
}

export interface FakeDiscountSiteChip {
  value: string
  label: string
  logoUrl?: string | null
}

export interface FakeDiscountsFiltersProps {
  status: FakeDiscountStatusFilter
  onStatusChange: (value: FakeDiscountStatusFilter) => void
  siteId: string
  onSiteChange: (value: string) => void
  siteChips: FakeDiscountSiteChip[]
  type: FakeDiscountTypeFilter
  onTypeChange: (value: FakeDiscountTypeFilter) => void
  /** "12 ta holat", or null while loading */
  countLabel: string | null
}

export interface FakeDiscountCardProps {
  item: FakeDiscount
  onOpen: (id: string) => void
}

export interface FakeDiscountDetailsProps {
  item: FakeDiscount
}

/** One row of the tracking list: label + value */
export interface FakeDiscountFact {
  labelKey: string
  value: string
}

export interface FakeDiscountPriceTileProps {
  label: string
  value: string
  hint: string | null
  /** The hint is the old price: struck through */
  struck?: boolean
  /** The value shows a fake discount: red */
  danger?: boolean
}

export interface FakeDiscountReviewFormProps {
  id: string
}

export interface FakeDiscountReviewFormValues extends Record<string, string> {
  note: string
}

export interface FakeDiscountsNoAccessProps {
  /** Guest: show the sign-in button */
  guest: boolean
}
