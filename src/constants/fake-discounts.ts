import { IconShieldAlert, IconShieldCheck } from '~/components/icons'
import type { ApiErrorMessageKeys } from '~/types/common'
import type { FakeDiscountStatus, FakeDiscountType } from '~/types/fake-discount'
import type {
  FakeDiscountStatusFilter,
  FakeDiscountStatusOption,
  FakeDiscountStatusStyle,
  FakeDiscountTypeFilter,
  FakeDiscountTypeOption,
  FakeDiscountTypeStyle,
} from '~/types/fake-discounts'

/** Items per request; the next page loads when the list nears its end */
export const FAKE_DISCOUNTS_PAGE_SIZE = 20

/** Start loading the next page when the end is this far away (in screen heights) */
export const FAKE_DISCOUNTS_END_THRESHOLD = 0.6

export const FAKE_DISCOUNTS_SKELETON_ROWS = 6

export const FAKE_DISCOUNTS_ALL_SITES = 'all'

export const FAKE_DISCOUNTS_DEFAULT_STATUS: FakeDiscountStatusFilter = 'NEW'

export const FAKE_DISCOUNTS_DEFAULT_TYPE: FakeDiscountTypeFilter = 'all'

export const FAKE_DISCOUNTS_DEFAULT_CURRENCY = 'UZS'

export const FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH = 2000

export const FAKE_DISCOUNT_STATUS_OPTIONS: FakeDiscountStatusOption[] = [
  { value: 'NEW', labelKey: 'fakeDiscounts.status.new' },
  { value: 'REVIEWED', labelKey: 'fakeDiscounts.status.reviewed' },
  { value: 'all', labelKey: 'fakeDiscounts.status.all' },
]

export const FAKE_DISCOUNT_TYPE_OPTIONS: FakeDiscountTypeOption[] = [
  { value: 'all', labelKey: 'fakeDiscounts.filters.allTypes' },
  { value: 'PRICE_RAISED_BEFORE_DISCOUNT', labelKey: 'fakeDiscounts.types.priceRaised' },
  { value: 'INFLATED_OLD_PRICE', labelKey: 'fakeDiscounts.types.inflatedOldPrice' },
]

export const FAKE_DISCOUNT_TYPE_STYLES: Record<FakeDiscountType, FakeDiscountTypeStyle> = {
  PRICE_RAISED_BEFORE_DISCOUNT: { labelKey: 'fakeDiscounts.types.priceRaised', color: 'error' },
  INFLATED_OLD_PRICE: { labelKey: 'fakeDiscounts.types.inflatedOldPrice', color: 'warning' },
}

export const FAKE_DISCOUNT_STATUS_STYLES: Record<FakeDiscountStatus, FakeDiscountStatusStyle> = {
  NEW: { labelKey: 'fakeDiscounts.status.new', color: 'error', icon: IconShieldAlert },
  REVIEWED: { labelKey: 'fakeDiscounts.status.reviewed', color: 'success', icon: IconShieldCheck },
}

export const FAKE_DISCOUNT_LOAD_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
}

export const FAKE_DISCOUNT_REVIEW_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
  409: { messageKey: 'fakeDiscounts.errors.alreadyReviewed' },
}

export const FAKE_DISCOUNT_WARNING_ERROR_KEYS: ApiErrorMessageKeys = {
  403: { messageKey: 'errors.forbidden' },
  404: { messageKey: 'fakeDiscounts.errors.notFound' },
  503: { messageKey: 'fakeDiscounts.warning.unavailable' },
}
