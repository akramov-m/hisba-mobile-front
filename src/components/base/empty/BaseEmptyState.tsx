import { View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { BaseEmptyStateProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

export function BaseEmptyState({ title, description, icon: Icon, action, className }: BaseEmptyStateProps) {
  const { colors } = useTheme()

  return (
    <View className={cn('items-center gap-1.5 px-4 py-8', className)}>
      {Icon
        ? (
            <View className="mb-2 size-12 items-center justify-center rounded-xl bg-elevated">
              <Icon size={22} color={colors.textMuted} strokeWidth={1.8} />
            </View>
          )
        : null}
      <BaseText variant="h3" className="text-center">{title}</BaseText>
      {description ? <BaseText tone="muted" className="text-center">{description}</BaseText> : null}
      {action ? <View className="mt-3">{action}</View> : null}
    </View>
  )
}
