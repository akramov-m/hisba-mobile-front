import { Pressable, View } from 'react-native'
import { useTheme } from '~/hooks/useTheme'
import type { BaseSegmentedProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

/** Segmented control (same role as web BaseTabs `pill`) */
export function BaseSegmented<T extends string>({ value, options, onChange, accessibilityLabel, className }: BaseSegmentedProps<T>) {
  const { colors } = useTheme()

  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} className={cn('flex-row gap-1 rounded-lg bg-elevated p-1', className)}>
      {options.map(({ value: optionValue, label, icon: Icon }) => {
        const active = optionValue === value
        return (
          <Pressable
            key={optionValue}
            onPress={() => onChange(optionValue)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            className={cn(
              'min-h-9 flex-1 flex-row items-center justify-center gap-1.5 rounded-md border border-transparent px-2',
              active && 'border-default bg-panel',
            )}
          >
            {Icon ? <Icon size={15} color={active ? colors.textHighlighted : colors.textMuted} strokeWidth={1.8} /> : null}
            <BaseText variant="caption" tone={active ? 'highlighted' : 'muted'} className="font-semibold" numberOfLines={1}>{label}</BaseText>
          </Pressable>
        )
      })}
    </View>
  )
}
