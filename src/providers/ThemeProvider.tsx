import { vars } from 'nativewind'
import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useColorScheme, View } from 'react-native'
import { THEME_STORAGE_KEY } from '~/constants/common/storage'
import { DEFAULT_THEME, THEME_COLORS, THEME_VARIABLES } from '~/constants/common/theme'
import { storage } from '~/lib/storage'
import type { ColorScheme, ThemeColors, ThemeContextValue, ThemePreference } from '~/types/common'
import { hexToRgbChannels } from '~/utils/color'

export const ThemeContext = createContext<ThemeContextValue | null>(null)

function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

function toCssVariables(colors: ThemeColors): Record<string, string> {
  return Object.fromEntries(
    Object.entries(THEME_VARIABLES).map(([key, variable]) => [variable, hexToRgbChannels(colors[key as keyof typeof THEME_VARIABLES])]),
  )
}

const CSS_VARIABLES: Record<ColorScheme, ReturnType<typeof vars>> = {
  light: vars(toCssVariables(THEME_COLORS.light)),
  dark: vars(toCssVariables(THEME_COLORS.dark)),
}

/**
 * Light/dark theme. Sets the color CSS variables for every NativeWind class below it
 * (bg-default, text-highlighted…) and exposes raw colors for props that need a value (icons, navigators).
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme()
  const [preference, setPreferenceState] = useState<ThemePreference>(DEFAULT_THEME)

  useEffect(() => {
    storage.get(THEME_STORAGE_KEY).then((stored) => {
      if (isThemePreference(stored)) setPreferenceState(stored)
    })
  }, [])

  const value = useMemo<ThemeContextValue>(() => {
    const scheme: ColorScheme = preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference
    return {
      preference,
      scheme,
      colors: THEME_COLORS[scheme],
      setPreference: (next) => {
        setPreferenceState(next)
        storage.set(THEME_STORAGE_KEY, next)
      },
    }
  }, [preference, system])

  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, CSS_VARIABLES[value.scheme]]}>{children}</View>
    </ThemeContext.Provider>
  )
}
