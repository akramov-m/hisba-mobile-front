import type { ReactNode } from 'react'
import type { TextInputProps, TextProps } from 'react-native'
import type { IconComponent } from './common'

/** Every Base component takes `className` (NativeWind) for layout tweaks from the outside */
export interface ClassNameProps {
  className?: string
}

export type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'overline'

export type TextTone = 'default' | 'toned' | 'muted' | 'dimmed' | 'highlighted' | 'primary' | 'error' | 'success' | 'warning' | 'inverted'

export interface BaseTextProps extends TextProps, ClassNameProps {
  variant?: TextVariant
  tone?: TextTone
  children?: ReactNode
}

export type ButtonVariant = 'solid' | 'soft' | 'ghost'

export type ButtonSize = 'sm' | 'md'

export interface BaseButtonProps extends ClassNameProps {
  label: string
  /** Screen-reader text when it should say more than the label */
  accessibilityLabel?: string
  onPress?: () => void
  variant?: ButtonVariant
  /** sm: compact, for headers (hit area is still 44pt) */
  size?: ButtonSize
  icon?: IconComponent
  loading?: boolean
  disabled?: boolean
  block?: boolean
}

export interface BaseScreenProps extends ClassNameProps {
  children?: ReactNode
  /** false for screens that render their own list (FlatList) */
  scroll?: boolean
  refreshing?: boolean
  onRefresh?: () => void
}

export interface BasePanelProps extends ClassNameProps {
  title?: string
  description?: string
  /** Right side of the header (buttons, badges) */
  actions?: ReactNode
  children?: ReactNode
  /** Classes of the body; default padding is p-4 */
  bodyClassName?: string
}

export interface BaseStatProps extends ClassNameProps {
  label: string
  value: string
  hint?: string
  /** Rich hint (replaces `hint`), e.g. ↑ 12 ↓ 3 */
  hintContent?: ReactNode
  icon?: IconComponent
  loading?: boolean
}

export interface BaseEmptyStateProps extends ClassNameProps {
  title: string
  description?: string
  icon?: IconComponent
  action?: ReactNode
}

export type AlertColor = 'error' | 'warning' | 'success' | 'primary'

export interface BaseAlertProps extends ClassNameProps {
  title: string
  description?: string
  icon?: IconComponent
  color?: AlertColor
}

export interface BaseSkeletonProps extends ClassNameProps {}

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface BaseAvatarProps extends ClassNameProps {
  name: string | null
  imageUrl?: string | null
  size?: AvatarSize
  square?: boolean
}

export interface BaseListItemProps extends ClassNameProps {
  title: string
  subtitle?: string
  leading?: ReactNode
  onPress?: () => void
  chevron?: boolean
}

export interface BaseProgressProps extends ClassNameProps {
  /** 0–100, clamped */
  value: number | null | undefined
  accessibilityLabel: string
}

export interface BaseSegmentedOption<T extends string> {
  value: T
  label: string
  icon?: IconComponent
}

export interface BaseSegmentedProps<T extends string> extends ClassNameProps {
  value: T
  options: BaseSegmentedOption<T>[]
  onChange: (value: T) => void
  accessibilityLabel?: string
}

export interface BaseInputProps extends ClassNameProps, Pick<TextInputProps,
  'value' | 'onChangeText' | 'placeholder' | 'keyboardType' | 'autoComplete' | 'textContentType'
  | 'autoCapitalize' | 'secureTextEntry' | 'returnKeyType' | 'onSubmitEditing' | 'editable' | 'maxLength' | 'autoFocus' | 'multiline'> {
  label: string
  icon?: IconComponent
  /** Validation error under the field (also turns the border red) */
  error?: string
  /** Hint under the field when there is no error */
  help?: string
  /** Right side inside the field (e.g. show/hide password) */
  trailing?: ReactNode
}

export type BasePasswordInputProps = Omit<BaseInputProps, 'secureTextEntry' | 'trailing' | 'icon'>

export interface BaseCodeInputProps extends ClassNameProps {
  label: string
  value: string
  onChange: (value: string) => void
  /** Called once all digits are entered */
  onComplete?: (value: string) => void
  length: number
  error?: string
  editable?: boolean
}

export type BadgeColor = 'success' | 'warning' | 'error' | 'primary' | 'neutral'

export interface BaseBadgeProps extends ClassNameProps {
  label: string
  color?: BadgeColor
  /** solid: filled (e.g. discount on a photo), soft: tinted */
  variant?: 'solid' | 'soft'
}

export interface BaseChipProps extends ClassNameProps {
  label: string
  selected?: boolean
  onPress: () => void
  /** Small logo before the label (marketplace) */
  imageUrl?: string | null
}

export interface BaseSearchInputProps extends ClassNameProps {
  value: string
  onChangeText: (value: string) => void
  placeholder: string
}

export interface BaseMessageInputProps extends ClassNameProps {
  value: string
  onChangeText: (value: string) => void
  onSend: () => void
  placeholder: string
  sendLabel: string
  maxLength?: number
  disabled?: boolean
}

/** One x position of BaseBarChart: a bar value and a trend-line value (either may be missing) */
export interface BaseChartPoint {
  key: string
  bar: number | null
  line: number | null
}

export interface BaseBarChartProps extends ClassNameProps {
  points: BaseChartPoint[]
  /** Index of the highlighted bar */
  selectedIndex: number
  onSelect: (index: number) => void
  /** Axis labels: left = bars, right = line, bottom = x of a point */
  formatBar: (value: number) => string
  formatLine: (value: number) => string
  formatX: (point: BaseChartPoint) => string
  accessibilityLabel: string
  height?: number
}
