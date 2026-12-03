/**
 * hisba-ai check types (same as web types/check.ts).
 * Money is a decimal string: never calculate with it as a float (formatting for display is fine).
 */
import type { BadgeColor } from './base'
import type { IconComponent } from './common'

export type CheckVerdict =
  | 'compliant'
  | 'violation'
  | 'insufficient_data'
  | 'not_regulated'
  | 'no_promotion'
  | 'product_not_found'
  | 'ambiguous_product'

export type CheckRuleStatus = 'passed' | 'failed' | 'warning' | 'inconclusive' | 'skipped' | 'exempt'

export type CheckClaimSource = 'photo' | 'code' | 'manual'

export type CheckErrorCode =
  | 'invalid_request'
  | 'image_rejected'
  | 'image_too_large'
  | 'not_a_promotion'
  | 'unsupported_code'
  | 'extraction_failed'
  | 'upstream_failed'

/** hisba-ai error body: `{ error, detail }` (not hisba-main's ProblemDetail) */
export interface CheckApiError {
  error: CheckErrorCode | string
  detail: string
}

/** What the check read from the photo / code (prices as decimal strings) */
export interface CheckClaim {
  source: CheckClaimSource
  siteCode: string | null
  storeName: string | null
  brand: string | null
  model: string | null
  productName: string | null
  category: string | null
  oldPrice: string | null
  newPrice: string | null
  discountPercent: string | null
  currency: string
}

export interface CheckProduct {
  id: string
  siteCode: string
  siteName: string | null
  name: string
  brand: string | null
  model: string | null
  category: string | null
  url: string | null
  imageUrl: string | null
}

export interface CheckAnalysis {
  promoPrice: string | null
  shownOldPrice: string | null
  referencePrice: string | null
  referenceAt: string | null
  promotionStart: string | null
  promotionStartObserved: boolean
  windowStart: string | null
  windowEnd: string | null
  advertisedDiscountPercent: string | null
  realDiscountPercent: string | null
}

export interface CheckRule {
  code: string
  status: CheckRuleStatus
  critical: boolean
  message: string
}

export interface CheckPricePoint {
  at: string
  amount: string
  oldAmount: string | null
  currency: string
  availability: string
}

export interface CheckCandidate {
  product: CheckProduct
  /** 0–1 */
  score: number
}

export interface CheckExtraction {
  model: string
  promptVersion: string
  /** 0–1 */
  confidence: number
}

/** POST /v1/checks/{photo,code,manual} */
export interface CheckReport {
  id: string
  checkedAt: string
  verdict: CheckVerdict
  /** Short Uzbek headline */
  title: string
  /** One-paragraph Uzbek explanation with the numbers */
  summary: string
  /** The AI was unsure of the numbers */
  needsReview: boolean
  claim: CheckClaim
  product: CheckProduct | null
  candidates: CheckCandidate[]
  analysis: CheckAnalysis | null
  rules: CheckRule[]
  history: CheckPricePoint[]
  extraction: CheckExtraction | null
}

export interface CheckCodeRequest {
  text: string
}

export interface CheckManualRequest {
  productId?: string | null
  siteCode?: string | null
  brand?: string | null
  model?: string | null
  productName?: string | null
  oldPrice?: string | null
  newPrice?: string | null
  discountPercent?: string | null
  currency?: string
}

/** A photo on the device, as React Native's FormData sends a file */
export interface CheckPhotoFile {
  uri: string
  name: string
  type: string
}

export interface CheckVerdictStyle {
  labelKey: string
  color: BadgeColor
  icon: IconComponent
}

export interface CheckRuleStyle {
  labelKey: string
  color: BadgeColor
  icon: IconComponent
}
