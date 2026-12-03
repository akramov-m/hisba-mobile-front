import type { BadgeColor } from '~/types/base'
import type { CheckClaimSource, CheckErrorCode } from '~/types/check'

export const PROMOTION_CHECK_PATH = '/promotion-check'

/**
 * Route params the scanner opens the check with: `code` (scanned QR / barcode text) or `photo` (local image uri
 * + `photoType`), and `at` (time of the scan) so scanning the same code again runs a new check.
 */
export const PROMOTION_CHECK_PARAMS = {
  code: 'code',
  photo: 'photo',
  photoType: 'photoType',
  at: 'at',
} as const

/** JPEG quality of a photo sent to the AI: small enough to upload fast, sharp enough to read prices */
export const PROMOTION_CHECK_PHOTO_QUALITY = 0.6

export const PROMOTION_CHECK_PHOTO_NAME = 'price-tag.jpg'

export const PROMOTION_CHECK_DEFAULT_PHOTO_TYPE = 'image/jpeg'

export const PROMOTION_CHECK_SOURCES: Record<CheckClaimSource, { labelKey: string }> = {
  photo: { labelKey: 'promotionCheck.sources.photo' },
  code: { labelKey: 'promotionCheck.sources.code' },
  manual: { labelKey: 'promotionCheck.sources.manual' },
}

/** hisba-ai `error` code → our text; anything else shows the backend `detail` (or the network text) */
export const PROMOTION_CHECK_ERRORS: Record<CheckErrorCode, { messageKey: string }> = {
  invalid_request: { messageKey: 'promotionCheck.errors.invalidRequest' },
  image_rejected: { messageKey: 'promotionCheck.errors.imageRejected' },
  image_too_large: { messageKey: 'promotionCheck.errors.imageTooLarge' },
  not_a_promotion: { messageKey: 'promotionCheck.errors.notAPromotion' },
  unsupported_code: { messageKey: 'promotionCheck.errors.unsupportedCode' },
  extraction_failed: { messageKey: 'promotionCheck.errors.extractionFailed' },
  upstream_failed: { messageKey: 'promotionCheck.errors.upstreamFailed' },
}

/** Tinted square behind the verdict icon */
export const PROMOTION_CHECK_TONE_TILE: Record<BadgeColor, string> = {
  success: 'border-success/20 bg-success/10',
  error: 'border-error/20 bg-error/10',
  warning: 'border-warning/20 bg-warning/10',
  primary: 'border-primary/20 bg-primary/10',
  neutral: 'border-default bg-elevated',
}
