import { useRef, type ComponentRef } from 'react'
import { Pressable, TextInput, View } from 'react-native'
import type { BaseCodeInputProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

/**
 * One-time code: N boxes over one hidden TextInput (number pad, SMS/email autofill).
 * Web: BasePinInput.
 */
export function BaseCodeInput({ label, value, onChange, onComplete, length, error, editable = true, className }: BaseCodeInputProps) {
  const input = useRef<ComponentRef<typeof TextInput>>(null)

  function change(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, length)
    onChange(digits)
    if (digits.length === length) onComplete?.(digits)
  }

  return (
    <View className={cn('gap-1.5', className)}>
      <BaseText tone="toned" className="font-medium">{label}</BaseText>
      <Pressable onPress={() => input.current?.focus()} accessible={false} className={cn('flex-row gap-2', !editable && 'opacity-60')}>
        {Array.from({ length }, (_, index) => {
          const active = editable && index === Math.min(value.length, length - 1)
          return (
            <View
              key={index}
              className={cn(
                'h-14 flex-1 items-center justify-center rounded-lg border bg-default',
                error ? 'border-error' : active ? 'border-primary' : 'border-default',
              )}
            >
              <BaseText variant="h2" style={{ fontVariant: ['tabular-nums'] }}>{value[index] ?? ''}</BaseText>
            </View>
          )
        })}
      </Pressable>
      <TextInput
        ref={input}
        value={value}
        onChangeText={change}
        editable={editable}
        maxLength={length}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        autoFocus
        accessibilityLabel={label}
        accessibilityHint={error}
        caretHidden
        className="absolute h-px w-px opacity-0"
      />
      {error ? <BaseText variant="caption" tone="error">{error}</BaseText> : null}
    </View>
  )
}
