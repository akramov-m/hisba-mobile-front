import { View } from 'react-native'
import type { BaseProgressProps } from '~/types/base'
import { cn } from '~/utils/cn'

/** Thin meter bar (web: the share bar in the promotion ranking) */
export function BaseProgress({ value, accessibilityLabel, className }: BaseProgressProps) {
  const percent = Math.min(Math.max(value ?? 0, 0), 100)

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }}
      className={cn('h-1.5 overflow-hidden rounded-full bg-elevated', className)}
    >
      <View className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
    </View>
  )
}
