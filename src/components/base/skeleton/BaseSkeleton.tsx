import { useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import type { BaseSkeletonProps } from '~/types/base'
import { cn } from '~/utils/cn'

/** Pulsing placeholder. Size comes from className: <BaseSkeleton className="h-4 w-32" /> */
export function BaseSkeleton({ className }: BaseSkeletonProps) {
  const opacity = useRef(new Animated.Value(0.5)).current

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    )
    loop.start()
    return () => loop.stop()
  }, [opacity])

  return (
    <Animated.View style={{ opacity }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View className={cn('h-4 rounded-md bg-accented', className)} />
    </Animated.View>
  )
}
