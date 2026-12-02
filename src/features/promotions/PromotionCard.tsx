import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { BaseAvatar, BaseBadge, BaseButton, BaseText } from '~/components/base'
import { IconExternalLink, IconSparkles } from '~/components/icons'
import { PROMOTIONS_AVAILABILITY, PROMOTIONS_DEFAULT_CURRENCY } from '~/constants/promotions'
import { useDate } from '~/hooks/useDate'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { PromotionCardProps } from '~/types/promotions'
import { orEmpty } from '~/utils/format'

/**
 * One promotion: photo with the discount badge, name, brand · category, marketplace, price (old price struck through), since when.
 * Tapping the card opens the product on the site; "AI batafsil" opens the Hisba AI chat about it.
 */
function PromotionCardComponent({ promotion, onOpen, onAskAi }: PromotionCardProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatMoney, formatPercent } = useNumberFormat()
  const { formatDateShort } = useDate()

  const { product, site, price } = promotion
  const name = product?.name ?? t('promotions.unnamed')
  const meta = [product?.brand, product?.category].filter(Boolean).join(' · ')
  const siteName = site?.name ?? product?.siteName ?? null
  const currency = price?.currency ?? PROMOTIONS_DEFAULT_CURRENCY
  const amount = orEmpty(formatMoney(price?.amount, currency))
  const oldAmount = formatMoney(price?.oldAmount, currency)
  const discount = price?.discountPercent === null || price?.discountPercent === undefined ? null : `−${formatPercent(price.discountPercent)}`
  const sinceDate = formatDateShort(promotion.startedAt)
  const availability = price?.availability ? PROMOTIONS_AVAILABILITY[price.availability] ?? null : null

  return (
    <View className="overflow-hidden rounded-2xl border border-default bg-panel">
      <Pressable
        onPress={() => onOpen(promotion)}
        disabled={!product?.url}
        accessibilityRole="link"
        accessibilityLabel={[name, amount, discount, siteName].filter(Boolean).join(', ')}
        accessibilityHint={product?.url ? t('promotions.openOnSite', { name }) : undefined}
        className="flex-row gap-3 p-3 active:bg-elevated"
      >
        <View>
          <BaseAvatar name={name} imageUrl={product?.imageUrl} size="xl" square />
          {discount ? <BaseBadge label={discount} color="success" variant="solid" className="absolute -left-1 -top-1" /> : null}
        </View>

        <View className="min-w-0 flex-1 justify-between gap-1.5">
          <View className="gap-0.5">
            <BaseText tone="highlighted" className="font-medium leading-5" numberOfLines={2}>{name}</BaseText>
            {meta ? <BaseText variant="caption" tone="muted" numberOfLines={1}>{meta}</BaseText> : null}
          </View>

          <View className="flex-row items-center gap-1.5">
            {siteName ? <BaseAvatar name={siteName} imageUrl={site?.logoUrl} size="xs" square className="border-0" /> : null}
            {siteName ? <BaseText variant="caption" tone="toned" className="shrink" numberOfLines={1}>{siteName}</BaseText> : null}
            {availability ? <BaseBadge label={t(availability.labelKey)} color="warning" /> : null}
          </View>

          <View className="flex-row items-end justify-between gap-2">
            <View className="min-w-0 shrink">
              <BaseText variant="h3" numberOfLines={1} style={{ fontVariant: ['tabular-nums'] }}>{amount}</BaseText>
              {oldAmount ? <BaseText variant="caption" tone="dimmed" className="line-through" numberOfLines={1}>{oldAmount}</BaseText> : null}
            </View>
            <View className="items-end gap-1">
              {product?.url ? <IconExternalLink size={14} color={colors.textDimmed} strokeWidth={2} /> : null}
              {sinceDate ? <BaseText variant="caption" tone="dimmed">{t('promotions.since', { date: sinceDate })}</BaseText> : null}
            </View>
          </View>
        </View>
      </Pressable>
      <View className="px-3 pb-3">
        <BaseButton
          size="sm"
          variant="soft"
          icon={IconSparkles}
          label={t('promotions.aiDetails')}
          accessibilityLabel={t('promotions.aiDetailsFor', { name })}
          onPress={() => onAskAi(promotion)}
          block
        />
      </View>
    </View>
  )
}

/** memo: the list re-renders on every new page; cards with the same data do not need to */
export const PromotionCard = memo(PromotionCardComponent)
