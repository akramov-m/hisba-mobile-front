import { createContext, type ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TAB_BAR_HEIGHT, TAB_BAR_MARGIN } from '~/constants/common/layout'

/** How much of the screen bottom the floating tab bar covers. 0 outside the tabs (modals). */
export const TabBarSpaceContext = createContext(0)

/** Wraps the tabs navigator so every tab screen can keep its last content above the floating bar */
export function TabBarSpaceProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets()
  const space = TAB_BAR_HEIGHT + Math.max(insets.bottom, TAB_BAR_MARGIN) + TAB_BAR_MARGIN

  return <TabBarSpaceContext.Provider value={space}>{children}</TabBarSpaceContext.Provider>
}
