import { View } from 'react-native'
import { BaseText } from '~/components/base'
import type { AuthCardProps } from '~/types/common'
import { Brand } from './Brand'

/** Frame of the login and register screens (web: CommonAuthCard): logo, title, description, form, footer link */
export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <View className="gap-6 pt-2">
      <View className="gap-4">
        <Brand />
        <View className="gap-1">
          <BaseText variant="h1">{title}</BaseText>
          <BaseText tone="muted">{description}</BaseText>
        </View>
      </View>
      {children}
      {footer ? <View className="flex-row flex-wrap items-center justify-center gap-1">{footer}</View> : null}
    </View>
  )
}
