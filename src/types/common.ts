import type { ComponentType, ReactNode } from 'react'
import type { ColorValue } from 'react-native'
import type { UserRole } from './auth'

export interface IconProps {
  size?: number
  color?: ColorValue
  strokeWidth?: number
}

export type IconComponent = ComponentType<IconProps>

/** hisba-main errors are ProblemDetail: { title, status, detail }. `message` is the older shape. */
export interface ApiError {
  status?: number
  title?: string
  detail?: string
  message?: string
}

export interface ApiErrorMessage {
  messageKey: string
}

/** HTTP status → translated message, for forms */
export type ApiErrorMessageKeys = Partial<Record<number, ApiErrorMessage>>

export type Translate = (key: string) => string

export type LocaleCode = 'uz' | 'ru' | 'en'

export interface LocaleOption {
  value: LocaleCode
  label: string
}

export type ThemePreference = 'system' | 'light' | 'dark'

export type ColorScheme = 'light' | 'dark'

export interface ThemeOption {
  value: ThemePreference
  labelKey: string
  icon: IconComponent
}

export interface ThemeColors {
  page: string
  panel: string
  bg: string
  bgMuted: string
  bgElevated: string
  bgAccented: string
  border: string
  borderMuted: string
  text: string
  textToned: string
  textMuted: string
  textDimmed: string
  textHighlighted: string
  textInverted: string
  primary: string
  primarySoft: string
  success: string
  warning: string
  error: string
  /** Medal colors: 1st, 2nd, 3rd place of a ranking */
  gold: string
  silver: string
  bronze: string
  chart: string[]
}

export interface ThemeContextValue {
  preference: ThemePreference
  scheme: ColorScheme
  colors: ThemeColors
  setPreference: (preference: ThemePreference) => void
}

export interface LocaleContextValue {
  locale: LocaleCode
  setLocale: (locale: LocaleCode) => void
}

export interface TabDefinition {
  name: string
  labelKey: string
  icon: IconComponent
  /** Header shows the Hisba logo instead of the title (home tab) */
  brandHeader?: boolean
  /** The raised round button in the middle: opens the scanner instead of switching tab */
  center?: boolean
  /** Shown only to these roles (signed in) */
  roles?: UserRole[]
  /** Hidden from these roles (their tab takes the place) */
  hiddenForRoles?: UserRole[]
}

export interface ScanTabButtonProps {
  label: string
  onPress: () => void
}

export interface ComingSoonProps {
  icon: IconComponent
}

export interface BrandProps {
  iconOnly?: boolean
  /** md: 32pt (headers), lg: 40pt (the AI chat avatar) */
  size?: 'md' | 'lg'
}

export interface LoadErrorProps {
  title: string
  message: string
  onRetry?: () => void
}

/** Field name → error text, from useForm */
export type FormErrors<T> = Partial<Record<keyof T, string>>

export interface AuthCardProps {
  title: string
  description: string
  children: ReactNode
  /** e.g. "No account? Sign up" */
  footer?: ReactNode
}

export interface LiquidColors {
  /** See-through background of the floating bar (over the blur) */
  glass: string
  /** The moving "drop" behind the active tab: clear, like water */
  fill: string
  ring: string
  /** Shadow under the floating bar */
  shadow: string
  /** Light line on the drop's top edge */
  highlight: string
  /** Shine on the upper half of the drop */
  gloss: string
  /** Darker lower edge, gives the drop volume */
  shade: string
  glow: string
}

export interface TabBarSlotProps {
  label: string
  icon: IconComponent
  focused: boolean
  onPress: () => void
  onLongPress: () => void
}

export interface ListFooterProps {
  loadingMore: boolean
  /** true when every page is loaded */
  reachedEnd: boolean
  /** shown items, for "all N shown" */
  shown: number
}
