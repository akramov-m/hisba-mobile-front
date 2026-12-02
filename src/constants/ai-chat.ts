import { IconCircleCheck, IconCircleDashed, IconCircleMinus, IconCircleX, IconTriangleAlert } from '~/components/icons'
import type { AiChatErrorKeys, AiChatRuleStyle, AiChatVerdictStyle } from '~/types/ai-chat'
import type { CheckRuleStatus, CheckVerdict } from '~/types/check'

export const AI_CHAT_PATH = '/ai-chat'

/** Typewriter (like the web): at least this many characters per second… */
export const AI_TYPEWRITER_MIN_CHARS_PER_SECOND = 90

/** …and a long answer still finishes within this time */
export const AI_TYPEWRITER_MAX_DURATION_MS = 6000

/** Follow new text only while the user is this close to the bottom (they may have scrolled up to read) */
export const AI_CHAT_STICK_TO_BOTTOM_PX = 96

/** hisba-ai limit for `question` */
export const AI_QUESTION_MAX_LENGTH = 500

export const AI_CHAT_SUGGESTIONS: { labelKey: string }[] = [
  { labelKey: 'aiChat.suggestions.isReal' },
  { labelKey: 'aiChat.suggestions.priceBefore' },
  { labelKey: 'aiChat.suggestions.worthBuying' },
]

/** hisba-ai `error` code → our text; any other failure shows aiChat.errors.unavailable */
export const AI_CHAT_ERROR_KEYS: AiChatErrorKeys = {
  promotion_not_found: { messageKey: 'aiChat.errors.notFound' },
  invalid_request: { messageKey: 'aiChat.errors.invalid' },
  upstream_failed: { messageKey: 'aiChat.errors.upstream' },
  extraction_failed: { messageKey: 'aiChat.errors.upstream' },
}

export const AI_CHAT_VERDICTS: Record<CheckVerdict, AiChatVerdictStyle> = {
  compliant: { labelKey: 'promotionCheck.verdicts.compliant', color: 'success' },
  violation: { labelKey: 'promotionCheck.verdicts.violation', color: 'error' },
  insufficient_data: { labelKey: 'promotionCheck.verdicts.insufficientData', color: 'warning' },
  not_regulated: { labelKey: 'promotionCheck.verdicts.notRegulated', color: 'neutral' },
  no_promotion: { labelKey: 'promotionCheck.verdicts.noPromotion', color: 'neutral' },
  product_not_found: { labelKey: 'promotionCheck.verdicts.productNotFound', color: 'warning' },
  ambiguous_product: { labelKey: 'promotionCheck.verdicts.ambiguousProduct', color: 'primary' },
}

/** `skipped` rules are not shown (they do not apply to this promotion) */
export const AI_CHAT_RULE_STYLES: Partial<Record<CheckRuleStatus, AiChatRuleStyle>> = {
  passed: { icon: IconCircleCheck, color: 'success' },
  failed: { icon: IconCircleX, color: 'error' },
  warning: { icon: IconTriangleAlert, color: 'warning' },
  inconclusive: { icon: IconCircleDashed, color: 'warning' },
  exempt: { icon: IconCircleMinus, color: 'textMuted' },
}

/** Rule code from hisba-ai → its short name */
export const AI_CHAT_RULE_NAMES: Record<string, { labelKey: string }> = {
  category_exemption: { labelKey: 'promotionCheck.rules.categoryExemption' },
  lowest_price_30d: { labelKey: 'promotionCheck.rules.lowestPrice30d' },
  history_coverage: { labelKey: 'promotionCheck.rules.historyCoverage' },
  discount_percent_matches: { labelKey: 'promotionCheck.rules.discountPercentMatches' },
  current_price_matches: { labelKey: 'promotionCheck.rules.currentPriceMatches' },
}
