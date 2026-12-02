import { useState } from 'react'
import { Image, View } from 'react-native'
import type { AvatarSize, BaseAvatarProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { initials } from '~/utils/format'
import { BaseText } from '../text/BaseText'

const SIZES: Record<AvatarSize, string> = {
  xs: 'size-5',
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
  xl: 'size-20',
}

/** Image with an initials fallback when the URL is missing or broken */
export function BaseAvatar({ name, imageUrl, size = 'md', square, className }: BaseAvatarProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(imageUrl) && !failed

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={cn(
        'items-center justify-center overflow-hidden border border-default bg-white',
        !showImage && 'bg-elevated',
        square ? (size === 'xl' ? 'rounded-xl' : size === 'xs' ? 'rounded' : 'rounded-lg') : 'rounded-full',
        SIZES[size],
        className,
      )}
    >
      {showImage
        ? <Image source={{ uri: imageUrl ?? undefined }} className="size-full" resizeMode="contain" onError={() => setFailed(true)} />
        : <BaseText variant={size === 'xl' ? 'h2' : 'caption'} tone="toned" className={cn('font-semibold', size === 'xs' && 'text-[8px]')}>{initials(name)}</BaseText>}
    </View>
  )
}
