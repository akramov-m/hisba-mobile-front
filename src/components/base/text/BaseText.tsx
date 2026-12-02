import { Text } from 'react-native'
import type { BaseTextProps, TextTone, TextVariant } from '~/types/base'
import { cn } from '~/utils/cn'

/** Type scale = hisba-erp main.css (text-display … text-overline), set in tailwind.config.js */
const VARIANTS: Record<TextVariant, string> = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  body: 'text-body',
  caption: 'text-caption',
  overline: 'text-overline uppercase',
}

const TONES: Record<TextTone, string> = {
  default: 'text-default',
  toned: 'text-toned',
  muted: 'text-muted',
  dimmed: 'text-dimmed',
  highlighted: 'text-highlighted',
  primary: 'text-primary',
  error: 'text-error',
  success: 'text-success',
  warning: 'text-warning',
  inverted: 'text-inverted',
}

const HEADINGS: TextVariant[] = ['display', 'h1', 'h2', 'h3']

export function BaseText({ variant = 'body', tone, className, children, ...rest }: BaseTextProps) {
  const heading = HEADINGS.includes(variant)

  return (
    <Text
      {...rest}
      accessibilityRole={heading ? 'header' : rest.accessibilityRole}
      className={cn(VARIANTS[variant], TONES[tone ?? (heading ? 'highlighted' : 'default')], className)}
    >
      {children}
    </Text>
  )
}
