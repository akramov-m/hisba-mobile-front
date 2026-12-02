import type { AxiosError } from 'axios'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react'
import { useTranslation } from 'react-i18next'
import { KeyboardAvoidingView, Platform, ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native'
import { BaseEmptyState } from '~/components/base'
import { IconSparkles } from '~/components/icons'
import { AI_CHAT_ERROR_KEYS, AI_CHAT_STICK_TO_BOTTOM_PX } from '~/constants/ai-chat'
import { AiChatComposer } from '~/features/ai-chat/AiChatComposer'
import { AiChatHeader } from '~/features/ai-chat/AiChatHeader'
import { AiChatMessageBubble } from '~/features/ai-chat/AiChatMessageBubble'
import { AiChatPromotionCard } from '~/features/ai-chat/AiChatPromotionCard'
import { useExplanationQuery } from '~/rest/query/explanation/explanation.query'
import type { AiChatMessage, AiChatPromotion, AiChatRouteParams } from '~/types/ai-chat'
import type { CheckApiError } from '~/types/check'
import type { ExplanationErrorCode, PromotionExplanation } from '~/types/explanation'

function isExplanationError(code: string | undefined): code is ExplanationErrorCode {
  return Boolean(code && code in AI_CHAT_ERROR_KEYS)
}

/**
 * "Hisba AI" chat about one promotion (web: CommonAiChat), opened by "AI batafsil" on a promotion card.
 * On open it asks hisba-ai for the general explanation; then the user can ask questions about the same promotion.
 * The page owns the messages and the requests; bubbles, rules and the composer live in features/ai-chat.
 */
export default function AiChatScreen() {
  const { t } = useTranslation()
  const params = useLocalSearchParams<AiChatRouteParams>()
  const { useExplainPromotionMutation } = useExplanationQuery()
  const explain = useExplainPromotionMutation()

  const promotion = useMemo<AiChatPromotion | null>(() => (params.id
    ? {
        id: params.id,
        name: params.name || t('promotions.unnamed'),
        siteName: params.siteName || null,
        imageUrl: params.imageUrl || null,
        priceLabel: params.priceLabel || null,
        oldPriceLabel: params.oldPriceLabel || null,
        discountLabel: params.discountLabel || null,
      }
    : null), [params, t])

  const [messages, setMessages] = useState<AiChatMessage[]>([])
  const sequence = useRef(0)
  const started = useRef(false)
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  /** false once the user scrolled up to read: then new text does not pull the list down */
  const atBottom = useRef(true)
  /** Waiting for an answer, or an answer is still being typed out: no new question until it is done */
  const busy = messages.some(message => message.status === 'pending' || (message.role === 'assistant' && message.status === 'done' && !message.typed))

  function nextId(): string {
    sequence.current += 1
    return `message-${sequence.current}`
  }

  function update(messageId: string, changes: Partial<AiChatMessage>) {
    setMessages(current => current.map(message => (message.id === messageId ? { ...message, ...changes } : message)))
  }

  function errorText(error: AxiosError<CheckApiError>): string {
    const code = error.response?.data?.error
    return isExplanationError(code) ? t(AI_CHAT_ERROR_KEYS[code].messageKey) : t('aiChat.errors.unavailable')
  }

  function request(messageId: string, question?: string) {
    if (!promotion) return
    explain.mutate({ promotionId: promotion.id, question }, {
      onSuccess: (explanation: PromotionExplanation) => update(messageId, {
        status: 'done',
        text: explanation.answer,
        title: explanation.title,
        verdict: explanation.verdict,
        source: explanation.answerSource,
        rules: question ? undefined : explanation.check?.rules ?? [],
      }),
      onError: error => update(messageId, { status: 'error', text: errorText(error) }),
    })
  }

  function askAssistant(question?: string) {
    atBottom.current = true
    const messageId = nextId()
    setMessages(current => [
      ...current,
      ...(question ? [{ id: nextId(), role: 'user' as const, text: question, status: 'done' as const }] : []),
      { id: messageId, role: 'assistant', text: '', status: 'pending', question },
    ])
    request(messageId, question)
  }

  function markTyped(messageId: string) {
    update(messageId, { typed: true })
  }

  function onScroll({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent
    atBottom.current = contentSize.height - contentOffset.y - layoutMeasurement.height < AI_CHAT_STICK_TO_BOTTOM_PX
  }

  function followNewContent() {
    if (atBottom.current) scroll.current?.scrollToEnd({ animated: false })
  }

  function retry(messageId: string) {
    const message = messages.find(item => item.id === messageId)
    if (!message || busy) return
    update(messageId, { status: 'pending', text: '' })
    request(messageId, message.question)
  }

  // The general explanation is requested once, when the chat opens (the ref survives dev double-effects)
  useEffect(() => {
    if (started.current || !promotion) return
    started.current = true
    askAssistant()
  }, [promotion])

  function close() {
    if (router.canGoBack()) router.back()
  }

  if (!promotion) {
    return (
      <View className="flex-1 bg-page">
        <AiChatHeader onClose={close} />
        <BaseEmptyState icon={IconSparkles} title={t('aiChat.welcomeTitle')} description={t('aiChat.noPromotion')} className="flex-1 justify-center" />
      </View>
    )
  }

  return (
    <KeyboardAvoidingView className="flex-1 bg-page" behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <AiChatHeader onClose={close} />
      <ScrollView
        ref={scroll}
        className="flex-1"
        contentContainerClassName="gap-6 p-4"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={32}
        onContentSizeChange={followNewContent}
      >
        <AiChatPromotionCard promotion={promotion} />
        {messages.map(message => <AiChatMessageBubble key={message.id} message={message} onRetry={retry} onTyped={markTyped} />)}
      </ScrollView>
      <AiChatComposer busy={busy} showSuggestions={!messages.some(message => message.role === 'user')} onSend={askAssistant} />
    </KeyboardAvoidingView>
  )
}
