import { useTranslation } from 'react-i18next'
import { Pressable, TextInput, View } from 'react-native'
import { IconSearch, IconX } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { BaseSearchInputProps } from '~/types/base'
import { cn } from '~/utils/cn'

/** Search field without a label: search icon, clear button */
export function BaseSearchInput({ value, onChangeText, placeholder, className }: BaseSearchInputProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <View className={cn('h-11 flex-row items-center gap-2 rounded-xl border border-default bg-panel px-3', className)}>
      <IconSearch size={18} color={colors.textDimmed} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textDimmed}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        className="flex-1 py-2 text-body text-highlighted"
      />
      {value
        ? (
            <Pressable onPress={() => onChangeText('')} accessibilityRole="button" accessibilityLabel={t('common.clear')} hitSlop={8} className="size-6 items-center justify-center rounded-full bg-accented">
              <IconX size={14} color={colors.textToned} strokeWidth={2.4} />
            </Pressable>
          )
        : null}
    </View>
  )
}
