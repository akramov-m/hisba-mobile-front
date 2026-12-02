import { RefreshControl, ScrollView, View } from 'react-native'
import { useTabBarSpace } from '~/hooks/useTabBarSpace'
import { useTheme } from '~/hooks/useTheme'
import type { BaseScreenProps } from '~/types/base'
import { cn } from '~/utils/cn'

/** Bottom padding of a screen, on top of the space under the floating tab bar */
const SCREEN_BOTTOM_PADDING = 32

/**
 * Page container for every screen: page background, padding, vertical gap, pull-to-refresh,
 * scrolls a focused input above the keyboard, keeps the last content above the floating tab bar. No scroll bar.
 */
export function BaseScreen({ children, scroll = true, refreshing = false, onRefresh, className }: BaseScreenProps) {
  const { colors } = useTheme()
  const tabBarSpace = useTabBarSpace()

  if (!scroll) {
    return <View className={cn('flex-1 bg-page', className)}>{children}</View>
  }

  return (
    <ScrollView
      className="flex-1 bg-page"
      contentContainerClassName={cn('gap-4 p-4', className)}
      contentContainerStyle={{ paddingBottom: SCREEN_BOTTOM_PADDING + tabBarSpace }}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      refreshControl={onRefresh
        ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />
        : undefined}
    >
      {children}
    </ScrollView>
  )
}
