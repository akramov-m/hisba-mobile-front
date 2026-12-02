import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAvatar, BaseListItem } from '~/components/base'
import type { MarketplaceListProps } from '~/types/marketplaces'

export function MarketplaceList({ sites, onSelect }: MarketplaceListProps) {
  const { t } = useTranslation()

  return (
    <View className="gap-2">
      {sites.map(site => (
        <BaseListItem
          key={site.id}
          title={site.name ?? t('marketplaces.unnamed')}
          leading={<BaseAvatar name={site.name} imageUrl={site.logoUrl} square />}
          onPress={() => onSelect(site)}
        />
      ))}
    </View>
  )
}
