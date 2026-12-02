import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BaseChip, BaseMessageInput } from '~/components/base'
import { AI_CHAT_SUGGESTIONS, AI_QUESTION_MAX_LENGTH } from '~/constants/ai-chat'
import type { AiChatComposerProps } from '~/types/ai-chat'

/** Bottom of the chat: ready questions (until the first one is asked) + the question field */
export function AiChatComposer({ busy, showSuggestions, onSend }: AiChatComposerProps) {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()
  const [text, setText] = useState('')

  function send(question: string) {
    const value = question.trim()
    if (!value || busy) return
    onSend(value)
    setText('')
  }

  return (
    <View className="gap-2 border-t border-default bg-page pt-2" style={{ paddingBottom: Math.max(insets.bottom, 8) }}>
      {showSuggestions && !busy
        ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerClassName="gap-2 px-4">
              {AI_CHAT_SUGGESTIONS.map(suggestion => (
                <BaseChip key={suggestion.labelKey} label={t(suggestion.labelKey)} onPress={() => send(t(suggestion.labelKey))} />
              ))}
            </ScrollView>
          )
        : null}
      <BaseMessageInput
        className="mx-4"
        value={text}
        onChangeText={setText}
        onSend={() => send(text)}
        placeholder={t('aiChat.placeholder')}
        sendLabel={t('aiChat.send')}
        maxLength={AI_QUESTION_MAX_LENGTH}
        disabled={busy}
      />
    </View>
  )
}
