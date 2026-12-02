import { View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { BaseStatProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseSkeleton } from '../skeleton/BaseSkeleton'
import { BaseText } from '../text/BaseText'

/** Same as web BaseStat: label + primary icon tile, big value, hint */
export function BaseStat({ label, value, hint, hintContent, icon: Icon, loading, className }: BaseStatProps) {
  const { colors } = useTheme()

  return (
    <View className={cn('min-w-0 gap-3 rounded-xl border border-default bg-panel p-4', className)}>
      <View className="flex-row items-start justify-between gap-2">
        <BaseText tone="muted" className="flex-1 font-medium" numberOfLines={2}>{label}</BaseText>
        {Icon
          ? (
              <View className="size-8 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10">
                <Icon size={16} color={colors.primary} strokeWidth={2} />
              </View>
            )
          : null}
      </View>
      {loading
        ? (
            <View className="gap-2">
              <BaseSkeleton className="h-8 w-24" />
              <BaseSkeleton className="h-3.5 w-32" />
            </View>
          )
        : (
            <View className="min-w-0">
              <BaseText variant="display" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ fontVariant: ['tabular-nums'] }}>
                {value}
              </BaseText>
              {hintContent
                ? <View className="mt-1 min-w-0 flex-row flex-wrap items-center gap-x-1.5">{hintContent}</View>
                : hint ? <BaseText variant="caption" tone="dimmed" className="mt-1" numberOfLines={1}>{hint}</BaseText> : null}
            </View>
          )}
    </View>
  )
}
