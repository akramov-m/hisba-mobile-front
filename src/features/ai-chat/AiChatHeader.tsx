import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BaseText } from '~/components/base'
import { IconSparkles, IconX } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { AiChatHeaderProps } from '~/types/ai-chat'

/** Top bar of the chat: AI mark, "Hisba AI", subtitle, close */
export function AiChatHeader({ onClose }: AiChatHeaderProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <View className="flex-row items-center gap-3 border-b border-default bg-page px-4 pb-3" style={{ paddingTop: insets.top + 8 }}>
      <View className="size-10 items-center justify-center rounded-full bg-primary">
        <IconSparkles size={20} color="white" strokeWidth={2} />
      </View>
      <View className="min-w-0 flex-1">
        <BaseText variant="h3">{t('aiChat.title')}</BaseText>
        <BaseText variant="caption" tone="muted" numberOfLines={1}>{t('aiChat.subtitle')}</BaseText>
      </View>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel={t('aiChat.close')}
        hitSlop={8}
        className="size-10 items-center justify-center rounded-full bg-elevated active:bg-accented"
      >
        <IconX size={20} color={colors.textToned} strokeWidth={2} />
      </Pressable>
    </View>
  )
}
