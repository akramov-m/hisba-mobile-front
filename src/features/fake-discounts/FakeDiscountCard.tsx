import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { BaseAvatar, BaseBadge, BaseText } from '~/components/base'
import { FAKE_DISCOUNT_STATUS_STYLES, FAKE_DISCOUNT_TYPE_STYLES, FAKE_DISCOUNTS_DEFAULT_CURRENCY } from '~/constants/fake-discounts'
import { useDate } from '~/hooks/useDate'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { FakeDiscountCardProps } from '~/types/fake-discounts'
import { orEmpty } from '~/utils/format'
import { isFakeDiscount } from '~/utils/fake-discount'

/**
 * One case (web: a row of FakeDiscountsTable): photo, name, what was found, marketplace,
 * promo price (old price struck through), claimed vs real discount, status and last detection. Tap opens the case.
 */
function FakeDiscountCardComponent({ item, onOpen }: FakeDiscountCardProps) {
  const { t } = useTranslation()
  const { formatMoney, formatDiscount } = useNumberFormat()
  const { formatDateShort } = useDate()

  const { product, site, evidence } = item
  const name = product?.name ?? t('fakeDiscounts.unnamed')
  const siteName = site?.name ?? product?.siteName ?? null
  const currency = evidence?.currency ?? FAKE_DISCOUNTS_DEFAULT_CURRENCY
  const price = orEmpty(formatMoney(evidence?.promotionAmount, currency))
  const oldPrice = formatMoney(evidence?.claimedOldAmount, currency)
  const claimed = formatDiscount(evidence?.claimedDiscountPercent)
  const real = formatDiscount(evidence?.realDiscountPercent)
  const status = FAKE_DISCOUNT_STATUS_STYLES[item.status]
  const types = item.types.map(type => FAKE_DISCOUNT_TYPE_STYLES[type]).filter(Boolean)
  const lastDetected = formatDateShort(item.lastDetectedAt)

  return (
    <Pressable
      onPress={() => onOpen(item.id)}
      accessibilityRole="button"
      accessibilityLabel={[name, ...types.map(type => t(type.labelKey)), siteName, price, t(status.labelKey)].filter(Boolean).join(', ')}
      className="gap-3 rounded-2xl border border-default bg-panel p-3 active:bg-elevated"
    >
      <View className="flex-row gap-3">
        <BaseAvatar name={name} imageUrl={product?.imageUrl} size="xl" square />
        <View className="min-w-0 flex-1 gap-1.5">
          <BaseText tone="highlighted" className="font-medium leading-5" numberOfLines={2}>{name}</BaseText>
          <View className="flex-row flex-wrap gap-1.5">
            {types.map(type => <BaseBadge key={type.labelKey} label={t(type.labelKey)} color={type.color} />)}
          </View>
          {siteName
            ? (
                <View className="flex-row items-center gap-1.5">
                  <BaseAvatar name={siteName} imageUrl={site?.logoUrl} size="xs" square className="border-0" />
                  <BaseText variant="caption" tone="toned" className="shrink" numberOfLines={1}>{siteName}</BaseText>
                </View>
              )
            : null}
        </View>
      </View>

      <View className="flex-row items-end justify-between gap-3 border-t border-default pt-3">
        <View className="min-w-0 shrink">
          <BaseText variant="h3" numberOfLines={1} style={{ fontVariant: ['tabular-nums'] }}>{price}</BaseText>
          {oldPrice ? <BaseText variant="caption" tone="dimmed" className="line-through" numberOfLines={1}>{oldPrice}</BaseText> : null}
        </View>
        <View className="items-end gap-1">
          {claimed ? <BaseBadge label={claimed} /> : null}
          {real
            ? (
                <BaseText variant="caption" tone={isFakeDiscount(evidence?.realDiscountPercent) ? 'error' : 'muted'} style={{ fontVariant: ['tabular-nums'] }}>
                  {t('fakeDiscounts.realShort', { value: real })}
                </BaseText>
              )
            : null}
        </View>
      </View>

      <View className="flex-row items-center justify-between gap-3">
        <BaseBadge label={t(status.labelKey)} color={status.color} />
        {lastDetected ? <BaseText variant="caption" tone="dimmed">{lastDetected}</BaseText> : null}
      </View>
    </Pressable>
  )
}

/** memo: the list re-renders on every new page; cards with the same data do not need to */
export const FakeDiscountCard = memo(FakeDiscountCardComponent)
