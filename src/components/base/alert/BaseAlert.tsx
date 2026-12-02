import { View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { AlertColor, BaseAlertProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

const COLORS: Record<AlertColor, string> = {
  error: 'border-error/25 bg-error/10',
  warning: 'border-warning/25 bg-warning/10',
  success: 'border-success/25 bg-success/10',
  primary: 'border-primary/25 bg-primary/10',
}

/** Inline message (same role as web BaseAlert / UAlert) */
export function BaseAlert({ title, description, icon: Icon, color = 'primary', className }: BaseAlertProps) {
  const { colors } = useTheme()

  return (
    <View accessibilityRole="alert" className={cn('flex-row gap-3 rounded-xl border p-3.5', COLORS[color], className)}>
      {Icon ? <Icon size={18} color={colors[color]} strokeWidth={2} /> : null}
      <View className="min-w-0 flex-1 gap-0.5">
        <BaseText tone={color} className="font-semibold">{title}</BaseText>
        {description ? <BaseText variant="caption" tone="toned">{description}</BaseText> : null}
      </View>
    </View>
  )
}
