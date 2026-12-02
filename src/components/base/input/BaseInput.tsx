import { TextInput, View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { BaseInputProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

/**
 * Label + field (+ icon, trailing slot) + error or help text. Same role as web BaseInput (UFormField + UInput).
 * `multiline`: a taller field that grows with the text (web: BaseTextarea).
 */
export function BaseInput({ label, icon: Icon, error, help, trailing, className, editable = true, multiline = false, ...input }: BaseInputProps) {
  const { colors } = useTheme()

  return (
    <View className={cn('gap-1.5', className)}>
      <BaseText tone="toned" className="font-medium">{label}</BaseText>
      <View
        className={cn(
          'min-h-12 flex-row gap-2.5 rounded-lg border bg-default px-3',
          multiline ? 'min-h-24 items-start' : 'items-center',
          error ? 'border-error' : 'border-default',
          !editable && 'opacity-60',
        )}
      >
        {Icon ? <Icon size={18} color={colors.textDimmed} strokeWidth={1.8} /> : null}
        <TextInput
          {...input}
          editable={editable}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          accessibilityLabel={label}
          accessibilityHint={error ?? help}
          placeholderTextColor={colors.textDimmed}
          className={cn('flex-1 py-3 text-body text-highlighted', multiline && 'max-h-40')}
        />
        {trailing}
      </View>
      {error
        ? <BaseText variant="caption" tone="error">{error}</BaseText>
        : help ? <BaseText variant="caption" tone="muted">{help}</BaseText> : null}
    </View>
  )
}
