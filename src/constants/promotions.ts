import type { PromotionSort } from '~/types/promotion'
import type { PromotionDiscountFilter, PromotionDiscountOption, PromotionSortOption } from '~/types/promotions'

/** Items per request; the next page loads when the list nears its end */
export const PROMOTIONS_PAGE_SIZE = 20

/** Start loading the next page when the end is this far away (in screen heights) */
export const PROMOTIONS_END_THRESHOLD = 0.6

export const PROMOTIONS_SEARCH_DEBOUNCE_MS = 400

export const PROMOTIONS_ALL_SITES = 'all'

export const PROMOTIONS_DEFAULT_SORT: PromotionSort = 'DISCOUNT'

export const PROMOTIONS_DEFAULT_DISCOUNT: PromotionDiscountFilter = 'all'

export const PROMOTIONS_SKELETON_ROWS = 6

export const PROMOTIONS_DEFAULT_CURRENCY = 'UZS'

export const PROMOTIONS_SORT_OPTIONS: PromotionSortOption[] = [
  { value: 'DISCOUNT', labelKey: 'promotions.sort.discount' },
  { value: 'NEWEST', labelKey: 'promotions.sort.newest' },
  { value: 'PRICE_ASC', labelKey: 'promotions.sort.priceAsc' },
  { value: 'PRICE_DESC', labelKey: 'promotions.sort.priceDesc' },
]

export const PROMOTIONS_DISCOUNT_OPTIONS: PromotionDiscountOption[] = [
  { value: 'all', labelKey: 'promotions.discount.all' },
  { value: '10', labelKey: 'promotions.discount.from10' },
  { value: '30', labelKey: 'promotions.discount.from30' },
  { value: '50', labelKey: 'promotions.discount.from50' },
]

export const PROMOTIONS_AVAILABILITY: Record<string, { labelKey: string }> = {
  OUT_OF_STOCK: { labelKey: 'promotions.availability.outOfStock' },
  PRE_ORDER: { labelKey: 'promotions.availability.preOrder' },
}
