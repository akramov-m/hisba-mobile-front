import { Pressable } from 'react-native'
import type { BaseChipProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseAvatar } from '../avatar/BaseAvatar'
import { BaseText } from '../text/BaseText'

/** Selectable pill for filters (marketplace, discount, sort). Use in a horizontal ScrollView. */
export function BaseChip({ label, selected, onPress, imageUrl, className }: BaseChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      hitSlop={{ top: 4, bottom: 4 }}
      className={cn(
        'h-9 flex-row items-center gap-1.5 rounded-full border px-3.5',
        selected ? 'border-primary bg-primary' : 'border-default bg-panel active:bg-elevated',
        imageUrl !== undefined && 'pl-1.5',
        className,
      )}
    >
      {imageUrl !== undefined ? <BaseAvatar name={label} imageUrl={imageUrl} size="xs" className="border-0" /> : null}
      <BaseText variant="caption" className={cn('font-semibold', selected ? 'text-white' : 'text-toned')} numberOfLines={1}>{label}</BaseText>
    </Pressable>
  )
}
