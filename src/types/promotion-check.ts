import type { CheckAnalysis, CheckCandidate, CheckProduct, CheckReport, CheckRule } from './check'

/** Route params of /promotion-check, set by the scanner (see PROMOTION_CHECK_PARAMS) */
export interface PromotionCheckRouteParams {
  [key: string]: string | undefined
  code?: string
  photo?: string
  photoType?: string
  at?: string
}

export interface PromotionCheckStartProps {
  onScan: () => void
}

export interface PromotionCheckAnalyzingProps {
  /** Local uri of the photo being checked; null for a scanned code */
  photoUri: string | null
}

export interface PromotionCheckConclusionProps {
  report: CheckReport
}

export interface PromotionCheckCandidatesProps {
  candidates: CheckCandidate[]
  /** id of the candidate being checked, null when none */
  pendingId: string | null
  onSelect: (productId: string) => void
}

export interface PromotionCheckAnalysisProps {
  analysis: CheckAnalysis
  currency: string
}

export interface PromotionCheckProductProps {
  product: CheckProduct
}

export interface PromotionCheckRulesProps {
  rules: CheckRule[]
}

/** One label + value of a small list (claimed prices, product details) */
export interface PromotionCheckFact {
  label: string
  value: string
  struck?: boolean
}
