import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAvatar, BaseBadge, BaseButton, BasePanel, BaseText } from '~/components/base'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { PromotionCheckCandidatesProps } from '~/types/promotion-check'
import { cn } from '~/utils/cn'
import { orEmpty } from '~/utils/format'

/** `ambiguous_product`: the products that may be on the photo, best first; choosing one checks it again */
export function PromotionCheckCandidates({ candidates, pendingId, onSelect }: PromotionCheckCandidatesProps) {
  const { t } = useTranslation()
  const { formatPercent } = useNumberFormat()

  return (
    <BasePanel title={t('promotionCheck.candidates.title')} description={t('promotionCheck.candidates.description')} bodyClassName="py-1">
      {candidates.map(({ product, score }, index) => (
        <View key={product.id} className={cn('gap-3 py-3', index > 0 && 'border-t border-default')}>
          <View className="flex-row items-center gap-3">
            <BaseAvatar name={product.name} imageUrl={product.imageUrl} size="lg" square />
            <View className="min-w-0 flex-1 gap-0.5">
              <BaseText tone="highlighted" className="font-medium" numberOfLines={2}>{product.name}</BaseText>
              <BaseText variant="caption" tone="muted" numberOfLines={1}>
                {[product.siteName ?? product.siteCode, product.brand, product.model].filter(Boolean).join(' · ')}
              </BaseText>
            </View>
          </View>
          <View className="flex-row items-center justify-between gap-3">
            <BaseBadge label={t('promotionCheck.candidates.score', { value: orEmpty(formatPercent(score * 100)) })} />
            <BaseButton
              label={t('promotionCheck.candidates.select')}
              variant="soft"
              size="sm"
              loading={pendingId === product.id}
              disabled={pendingId !== null}
              onPress={() => onSelect(product.id)}
            />
          </View>
        </View>
      ))}
    </BasePanel>
  )
}
