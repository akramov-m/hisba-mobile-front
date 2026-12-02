import { View } from 'react-native'
import type { BadgeColor, BaseBadgeProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

const SOFT: Record<BadgeColor, { root: string, text: string }> = {
  success: { root: 'bg-success/15', text: 'text-success' },
  warning: { root: 'bg-warning/15', text: 'text-warning' },
  error: { root: 'bg-error/15', text: 'text-error' },
  primary: { root: 'bg-primary/15', text: 'text-primary' },
  neutral: { root: 'bg-elevated', text: 'text-toned' },
}

const SOLID: Record<BadgeColor, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  primary: 'bg-primary',
  neutral: 'bg-inverted',
}

/** Small label: discount, status, count (web: BaseBadge / UBadge) */
export function BaseBadge({ label, color = 'neutral', variant = 'soft', className }: BaseBadgeProps) {
  const solid = variant === 'solid'

  return (
    <View className={cn('self-start rounded-md px-1.5 py-0.5', solid ? SOLID[color] : SOFT[color].root, className)}>
      <BaseText variant="caption" className={cn('font-bold', solid ? 'text-white' : SOFT[color].text)} style={{ fontVariant: ['tabular-nums'] }}>
        {label}
      </BaseText>
    </View>
  )
}
