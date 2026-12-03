import {
  IconCircleCheck,
  IconCircleDashed,
  IconCircleMinus,
  IconCircleX,
  IconInfo,
  IconPackageSearch,
  IconTriangleAlert,
} from '~/components/icons'
import type { CheckRuleStatus, CheckRuleStyle, CheckVerdict, CheckVerdictStyle } from '~/types/check'

/** hisba-ai check verdicts, shared by the promotion check and the AI chat */
export const CHECK_VERDICTS: Record<CheckVerdict, CheckVerdictStyle> = {
  compliant: { labelKey: 'promotionCheck.verdicts.compliant', color: 'success', icon: IconCircleCheck },
  violation: { labelKey: 'promotionCheck.verdicts.violation', color: 'error', icon: IconCircleX },
  insufficient_data: { labelKey: 'promotionCheck.verdicts.insufficientData', color: 'warning', icon: IconTriangleAlert },
  not_regulated: { labelKey: 'promotionCheck.verdicts.notRegulated', color: 'neutral', icon: IconCircleMinus },
  no_promotion: { labelKey: 'promotionCheck.verdicts.noPromotion', color: 'neutral', icon: IconCircleMinus },
  product_not_found: { labelKey: 'promotionCheck.verdicts.productNotFound', color: 'warning', icon: IconPackageSearch },
  ambiguous_product: { labelKey: 'promotionCheck.verdicts.ambiguousProduct', color: 'primary', icon: IconInfo },
}

export const CHECK_RULE_STATUSES: Record<CheckRuleStatus, CheckRuleStyle> = {
  passed: { labelKey: 'promotionCheck.ruleStatus.passed', color: 'success', icon: IconCircleCheck },
  failed: { labelKey: 'promotionCheck.ruleStatus.failed', color: 'error', icon: IconCircleX },
  warning: { labelKey: 'promotionCheck.ruleStatus.warning', color: 'warning', icon: IconTriangleAlert },
  inconclusive: { labelKey: 'promotionCheck.ruleStatus.inconclusive', color: 'warning', icon: IconCircleDashed },
  skipped: { labelKey: 'promotionCheck.ruleStatus.skipped', color: 'neutral', icon: IconCircleMinus },
  exempt: { labelKey: 'promotionCheck.ruleStatus.exempt', color: 'neutral', icon: IconCircleMinus },
}

/** Rule code from hisba-ai → its short name */
export const CHECK_RULE_NAMES: Record<string, { labelKey: string }> = {
  category_exemption: { labelKey: 'promotionCheck.rules.categoryExemption' },
  lowest_price_30d: { labelKey: 'promotionCheck.rules.lowestPrice30d' },
  history_coverage: { labelKey: 'promotionCheck.rules.historyCoverage' },
  discount_percent_matches: { labelKey: 'promotionCheck.rules.discountPercentMatches' },
  current_price_matches: { labelKey: 'promotionCheck.rules.currentPriceMatches' },
}
