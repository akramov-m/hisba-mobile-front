import { Pressable, View } from 'react-native'
import { IconChevronRight } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { BaseListItemProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

export function BaseListItem({ title, subtitle, leading, onPress, chevron = Boolean(onPress), className }: BaseListItemProps) {
  const { colors } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      className={cn('min-h-[60px] flex-row items-center gap-3 rounded-xl border border-default bg-panel px-3.5 py-2.5 active:bg-elevated', className)}
    >
      {leading}
      <View className="min-w-0 flex-1 gap-0.5">
        <BaseText variant="h3" numberOfLines={1}>{title}</BaseText>
        {subtitle ? <BaseText variant="caption" tone="muted" numberOfLines={1}>{subtitle}</BaseText> : null}
      </View>
      {chevron ? <IconChevronRight size={18} color={colors.textDimmed} /> : null}
    </Pressable>
  )
}
