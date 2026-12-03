import type { AiChatErrorKeys } from '~/types/ai-chat'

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

