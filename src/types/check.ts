/**
 * hisba-ai response types (same as web types/check.ts, only the parts the app uses).
 * Money is a decimal string: never parse it through a float.
 */
export type CheckVerdict =
  | 'compliant'
  | 'violation'
  | 'insufficient_data'
  | 'not_regulated'
  | 'no_promotion'
  | 'product_not_found'
  | 'ambiguous_product'

export type CheckRuleStatus = 'passed' | 'failed' | 'warning' | 'inconclusive' | 'skipped' | 'exempt'

/** hisba-ai error body: `{ error, detail }` (not hisba-main's ProblemDetail) */
export interface CheckApiError {
  error: string
  detail: string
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
