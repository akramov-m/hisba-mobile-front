import { useContext } from 'react'
import { TabBarSpaceContext } from '~/providers/TabBarSpaceProvider'

/** Bottom space taken by the floating tab bar (0 outside the tabs). Add it to a scroll view's bottom padding. */
export function useTabBarSpace(): number {
  return useContext(TabBarSpaceContext)
}
