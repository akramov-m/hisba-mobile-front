import { Image, View } from 'react-native'
import { BRAND_ICON, BRAND_NAME, BRAND_WORDMARK_DARK, BRAND_WORDMARK_LIGHT } from '~/constants/common/brand'
import { useTheme } from '~/hooks/useTheme'
import type { BrandProps } from '~/types/common'
import { cn } from '~/utils/cn'

/** Hisba logo from assets/images. Never redraw it. */
export function Brand({ iconOnly, size = 'md' }: BrandProps) {
  const { scheme } = useTheme()

  return (
    <View className="flex-row items-center gap-2" accessible accessibilityLabel={BRAND_NAME}>
      <Image source={BRAND_ICON} className={cn(size === 'lg' ? 'size-10 rounded-[11px]' : 'size-8 rounded-[9px]')} />
      {iconOnly ? null : <Image source={scheme === 'dark' ? BRAND_WORDMARK_DARK : BRAND_WORDMARK_LIGHT} className="h-7 w-24" resizeMode="contain" />}
    </View>
  )
}
