import { View } from 'react-native'
import { BaseAvatar, BaseBadge, BaseText } from '~/components/base'
import type { AiChatPromotionCardProps } from '~/types/ai-chat'

/** The promotion the chat is about, pinned at the top of the conversation */
export function AiChatPromotionCard({ promotion }: AiChatPromotionCardProps) {
  return (
    <View className="flex-row items-center gap-3 rounded-2xl border border-default bg-panel p-3">
      <BaseAvatar name={promotion.name} imageUrl={promotion.imageUrl} size="lg" square />
      <View className="min-w-0 flex-1 gap-0.5">
        <BaseText tone="highlighted" className="font-medium" numberOfLines={2}>{promotion.name}</BaseText>
        <View className="flex-row flex-wrap items-center gap-x-2 gap-y-1">
          {promotion.priceLabel ? <BaseText className="font-semibold" tone="highlighted">{promotion.priceLabel}</BaseText> : null}
          {promotion.oldPriceLabel ? <BaseText variant="caption" tone="dimmed" className="line-through">{promotion.oldPriceLabel}</BaseText> : null}
          {promotion.discountLabel ? <BaseBadge label={promotion.discountLabel} color="success" /> : null}
        </View>
        {promotion.siteName ? <BaseText variant="caption" tone="muted" numberOfLines={1}>{promotion.siteName}</BaseText> : null}
      </View>
    </View>
  )
}
