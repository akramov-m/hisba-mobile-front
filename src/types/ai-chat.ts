import type { BadgeColor } from './base'
import type { CheckRule, CheckVerdict } from './check'
import type { IconComponent } from './common'
import type { ExplanationAnswerSource, ExplanationErrorCode } from './explanation'

/** What the chat shows about the promotion it was opened for (passed as route params, already formatted) */
export interface AiChatPromotion {
  id: string
  name: string
  siteName: string | null
  imageUrl: string | null
  priceLabel: string | null
  oldPriceLabel: string | null
  discountLabel: string | null
}

/** Route params of /ai-chat (strings; empty string = no value) */
export type AiChatRouteParams = Record<keyof AiChatPromotion, string>

export type AiChatRole = 'user' | 'assistant'

export type AiChatMessageStatus = 'pending' | 'done' | 'error'

export interface AiChatMessage {
  id: string
  role: AiChatRole
  text: string
  status: AiChatMessageStatus
  /** The question this assistant message answers (undefined = the first, general explanation) */
  question?: string
  title?: string
  verdict?: CheckVerdict
  source?: ExplanationAnswerSource
  /** Only on the first answer: the check rules behind the verdict */
  rules?: CheckRule[]
  /** The answer was already typed out once: show it whole from now on */
  typed?: boolean
}

export interface AiChatVerdictStyle {
  labelKey: string
  color: BadgeColor
}

export interface AiChatRuleStyle {
  icon: IconComponent
  color: 'success' | 'error' | 'warning' | 'textMuted'
}

export type AiChatErrorKeys = Record<ExplanationErrorCode, { messageKey: string }>

export interface AiChatHeaderProps {
  onClose: () => void
}

export interface AiChatPromotionCardProps {
  promotion: AiChatPromotion
}

export interface AiChatMessageBubbleProps {
  message: AiChatMessage
  onRetry: (messageId: string) => void
  /** The typewriter finished (or was skipped) for this message */
  onTyped: (messageId: string) => void
}

export interface AiChatRulesProps {
  rules: CheckRule[]
}

export interface AiChatComposerProps {
  busy: boolean
  /** Ready questions are shown until the user asks their first one */
  showSuggestions: boolean
  onSend: (question: string) => void
}

