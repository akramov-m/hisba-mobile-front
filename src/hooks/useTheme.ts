import { useContext } from 'react'
import { ThemeContext } from '~/providers/ThemeProvider'
import type { ThemeContextValue } from '~/types/common'

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside ThemeProvider')
  return value
}
