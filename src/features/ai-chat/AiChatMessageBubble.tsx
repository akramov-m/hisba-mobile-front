import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { BaseBadge, BaseButton, BaseText } from '~/components/base'
import { IconRefresh } from '~/components/icons'
import { CHECK_VERDICTS } from '~/constants/common/check'
import { useTypewriter } from '~/hooks/useTypewriter'
import type { AiChatMessageBubbleProps } from '~/types/ai-chat'
import { AiChatRules } from './AiChatRules'
import { AiChatTypingDots } from './AiChatTypingDots'

/**
 * One chat message, like ChatGPT. User: a grey bubble on the right. Assistant: no bubble, full-width text on the page:
 * bouncing dots while waiting → verdict + the answer typed out letter by letter (tap to show it all) → rules.
 * Error: text + retry.
 */
export function AiChatMessageBubble({ message, onRetry, onTyped }: AiChatMessageBubbleProps) {
  const { t } = useTranslation()

  const isAnswer = message.role === 'assistant' && message.status === 'done'
  const { shown, typing, finish } = useTypewriter(
    isAnswer ? message.text.length : 0,
    isAnswer && !message.typed,
    () => onTyped(message.id),
  )

  if (message.role === 'user') {
    return (
      <View className="max-w-[85%] self-end rounded-3xl bg-elevated px-4 py-2.5">
        <BaseText tone="highlighted">{message.text}</BaseText>
      </View>
    )
  }

  const verdict = message.verdict ? CHECK_VERDICTS[message.verdict] : null

  return (
    <Pressable
      onPress={typing ? finish : undefined}
      disabled={!typing}
      accessibilityLiveRegion="polite"
      accessibilityState={{ busy: message.status === 'pending' || typing }}
      className="gap-3 self-stretch"
    >
      {message.status === 'pending' ? <AiChatTypingDots /> : null}

      {message.status === 'error'
        ? (
            <>
              <BaseText tone="error">{message.text}</BaseText>
              <BaseButton size="sm" variant="soft" icon={IconRefresh} label={t('aiChat.retry')} onPress={() => onRetry(message.id)} />
            </>
          )
        : null}

      {isAnswer
        ? (
            <>
              {verdict && !message.question
                ? (
                    <View className="gap-1.5">
                      <BaseBadge label={t(verdict.labelKey)} color={verdict.color} />
                      {message.title ? <BaseText variant="h3">{message.title}</BaseText> : null}
                    </View>
                  )
                : null}
              {/* Screen readers get the whole answer at once, not every typed letter */}
              <BaseText tone="highlighted" className="text-[15px] leading-6" selectable={!typing} accessibilityLabel={message.text}>
                {message.text.slice(0, shown)}
                {typing ? <BaseText tone="primary">▍</BaseText> : null}
              </BaseText>
              {!typing && message.rules?.length ? <AiChatRules rules={message.rules} /> : null}
              {!typing && message.source === 'template' ? <BaseText variant="caption" tone="dimmed">{t('aiChat.templateAnswer')}</BaseText> : null}
            </>
          )
        : null}
    </Pressable>
  )
}
