import { useTranslation } from 'react-i18next'
import { Linking, View } from 'react-native'
import { BaseAvatar, BaseButton, BasePanel, BaseText } from '~/components/base'
import { IconExternalLink } from '~/components/icons'
import type { PromotionCheckFact, PromotionCheckProductProps } from '~/types/promotion-check'

/** The product the check matched: photo, name, marketplace / brand / model / category, link to the site */
export function PromotionCheckProduct({ product }: PromotionCheckProductProps) {
  const { t } = useTranslation()
  const url = product.url

  const details = [
    { label: t('promotionCheck.product.site'), value: product.siteName ?? product.siteCode },
    { label: t('promotionCheck.product.brand'), value: product.brand },
    { label: t('promotionCheck.product.model'), value: product.model },
    { label: t('promotionCheck.product.category'), value: product.category },
  ].filter((item): item is PromotionCheckFact => Boolean(item.value))

  return (
    <BasePanel title={t('promotionCheck.product.title')}>
      <View className="gap-4">
        <View className="flex-row items-start gap-3">
          <BaseAvatar name={product.name} imageUrl={product.imageUrl} size="xl" square />
          <BaseText variant="h3" className="min-w-0 flex-1">{product.name}</BaseText>
        </View>
        <View className="flex-row flex-wrap gap-y-3">
          {details.map(item => (
            <View key={item.label} className="w-1/2 min-w-0 pr-3">
              <BaseText variant="caption" tone="muted">{item.label}</BaseText>
              <BaseText tone="highlighted" numberOfLines={1}>{item.value}</BaseText>
            </View>
          ))}
        </View>
        {url
          ? <BaseButton label={t('promotionCheck.product.open')} icon={IconExternalLink} variant="soft" onPress={() => Linking.openURL(url)} block />
          : null}
      </View>
    </BasePanel>
  )
}
