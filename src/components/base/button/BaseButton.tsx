import { ActivityIndicator, Pressable, View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { BaseButtonProps, ButtonSize, ButtonVariant } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

const VARIANTS: Record<ButtonVariant, { root: string, text: string }> = {
  solid: { root: 'bg-primary active:opacity-80', text: 'text-white' },
  soft: { root: 'bg-primary/10 active:bg-primary/20', text: 'text-primary' },
  ghost: { root: 'active:bg-elevated', text: 'text-primary' },
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3',
  md: 'min-h-11 px-4',
}

export function BaseButton({ label, accessibilityLabel, onPress, variant = 'solid', size = 'md', icon: Icon, loading, disabled, block, className }: BaseButtonProps) {
  const { colors } = useTheme()
  const inactive = disabled || loading
  const iconColor = variant === 'solid' ? '#ffffff' : colors.primary

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      hitSlop={size === 'sm' ? 4 : undefined}
      className={cn(
        'items-center justify-center rounded-lg',
        SIZES[size],
        block ? 'self-stretch' : 'self-start',
        VARIANTS[variant].root,
        inactive && 'opacity-50',
        className,
      )}
    >
      <View className="flex-row items-center gap-2">
        {loading
          ? <ActivityIndicator size="small" color={iconColor} />
          : Icon && <Icon size={16} color={iconColor} strokeWidth={2} />}
        <BaseText className={cn('font-semibold', VARIANTS[variant].text)}>{label}</BaseText>
      </View>
    </Pressable>
  )
}
