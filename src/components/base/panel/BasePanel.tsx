import { View } from 'react-native'
import type { BasePanelProps } from '~/types/base'
import { cn } from '~/utils/cn'
import { BaseText } from '../text/BaseText'

/** Same as web BasePanel: panel surface, header (title + description + actions) with a bottom border, body */
export function BasePanel({ title, description, actions, children, className, bodyClassName }: BasePanelProps) {
  return (
    <View className={cn('min-w-0 overflow-hidden rounded-xl border border-default bg-panel', className)}>
      {title || actions
        ? (
            <View className="flex-row items-start justify-between gap-3 border-b border-default px-4 py-3.5">
              <View className="min-w-0 flex-1">
                {title ? <BaseText variant="h3" numberOfLines={1}>{title}</BaseText> : null}
                {description ? <BaseText variant="caption" tone="muted" className="mt-0.5" numberOfLines={2}>{description}</BaseText> : null}
              </View>
              {actions ? <View className="shrink-0 flex-row items-center gap-2">{actions}</View> : null}
            </View>
          )
        : null}
      <View className={cn('p-4', bodyClassName)}>{children}</View>
    </View>
  )
}
