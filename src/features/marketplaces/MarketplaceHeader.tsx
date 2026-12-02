import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAvatar, BaseText } from '~/components/base'
import type { MarketplaceHeaderProps } from '~/types/marketplaces'

export function MarketplaceHeader({ site }: MarketplaceHeaderProps) {
  const { t } = useTranslation()

  return (
    <View className="flex-row items-center gap-3">
      <BaseAvatar name={site.name} imageUrl={site.logoUrl} size="lg" square />
      <BaseText variant="h2" className="flex-1" numberOfLines={1}>{site.name ?? t('marketplaces.unnamed')}</BaseText>
    </View>
  )
}
