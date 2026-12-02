import { useTranslation } from 'react-i18next'
import { ActivityIndicator, View } from 'react-native'
import { BaseText } from '~/components/base'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { ListFooterProps } from '~/types/common'

/** End of an endless list: spinner while the next page loads, "all shown" at the very end */
export function ListFooter({ loadingMore, reachedEnd, shown }: ListFooterProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatInteger } = useNumberFormat()

  if (loadingMore) {
    return (
      <View className="items-center py-5">
        <ActivityIndicator color={colors.primary} />
      </View>
    )
  }

  if (reachedEnd && shown > 0) {
    return (
      <View className="items-center py-5">
        <BaseText variant="caption" tone="dimmed">{t('common.allShown', { count: formatInteger(shown) ?? String(shown) })}</BaseText>
      </View>
    )
  }

  return null
}
