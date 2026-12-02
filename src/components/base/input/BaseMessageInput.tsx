import { Pressable, TextInput, View } from 'react-native'
import { IconSend } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { BaseMessageInputProps } from '~/types/base'
import { cn } from '~/utils/cn'

/** Chat composer: growing text field (up to ~5 lines) + round send button */
export function BaseMessageInput({ value, onChangeText, onSend, placeholder, sendLabel, maxLength, disabled, className }: BaseMessageInputProps) {
  const { colors } = useTheme()
  const canSend = !disabled && value.trim().length > 0

  return (
    <View className={cn('flex-row items-end gap-2 rounded-3xl border border-default bg-panel py-1.5 pl-4 pr-1.5', className)}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textDimmed}
        accessibilityLabel={placeholder}
        maxLength={maxLength}
        multiline
        editable={!disabled}
        className="max-h-32 min-h-9 flex-1 py-2 text-body text-highlighted"
      />
      <Pressable
        onPress={onSend}
        disabled={!canSend}
        accessibilityRole="button"
        accessibilityLabel={sendLabel}
        accessibilityState={{ disabled: !canSend }}
        hitSlop={6}
        className={cn('size-9 items-center justify-center rounded-full', canSend ? 'bg-primary active:opacity-80' : 'bg-elevated')}
      >
        <IconSend size={18} color={canSend ? 'white' : colors.textDimmed} strokeWidth={2.2} />
      </Pressable>
    </View>
  )
}
