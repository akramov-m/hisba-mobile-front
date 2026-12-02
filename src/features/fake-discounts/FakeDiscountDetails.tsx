import { useTranslation } from 'react-i18next'
import { Linking, View } from 'react-native'
import { BaseAlert, BaseAvatar, BaseBadge, BaseButton, BaseText } from '~/components/base'
import { IconExternalLink, IconShieldCheck, IconTriangleAlert } from '~/components/icons'
import { FAKE_DISCOUNT_STATUS_STYLES, FAKE_DISCOUNT_TYPE_STYLES, FAKE_DISCOUNTS_DEFAULT_CURRENCY } from '~/constants/fake-discounts'
import { useDate } from '~/hooks/useDate'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { FakeDiscountDetailsProps, FakeDiscountFact, FakeDiscountPriceTileProps } from '~/types/fake-discounts'
import { cn } from '~/utils/cn'
import { isFakeDiscount } from '~/utils/fake-discount'
import { EMPTY_VALUE, orEmpty } from '~/utils/format'

/**
 * The evidence of one case (web: FakeDiscountDetails): product, prices and discounts,
 * what was found (in plain words), tracking facts, and the review if it is done.
 */
export function FakeDiscountDetails({ item }: FakeDiscountDetailsProps) {
  const { t } = useTranslation()
  const { formatMoney, formatDiscount, formatPercent, formatInteger, formatDateTime } = useNumberFormat()
  const { formatDateShort } = useDate()

  const { product, site, evidence, review } = item
  const name = product?.name ?? t('fakeDiscounts.unnamed')
  const meta = [product?.brand, product?.category].filter(Boolean).join(' · ')
  const siteName = site?.name ?? product?.siteName ?? EMPTY_VALUE
  const productUrl = product?.url ?? null
  const status = FAKE_DISCOUNT_STATUS_STYLES[item.status]
  const types = item.types.map(type => FAKE_DISCOUNT_TYPE_STYLES[type]).filter(Boolean)
  const currency = evidence?.currency ?? FAKE_DISCOUNTS_DEFAULT_CURRENCY
  const money = (value: number | null | undefined) => orEmpty(formatMoney(value, currency))

  const low = evidence?.lowestPriceBefore
  const high = evidence?.highestPriceBefore
  const priceRange = low === null || low === undefined || high === null || high === undefined
    ? EMPTY_VALUE
    : t('fakeDiscounts.details.range', { min: money(low), max: money(high) })

  function priceRaisedText(): string | null {
    if (!evidence || !item.types.includes('PRICE_RAISED_BEFORE_DISCOUNT')) return null
    const params = {
      from: money(evidence.priceBeforeRaise),
      to: money(evidence.raisedPrice),
      percent: orEmpty(formatPercent(evidence.raisePercent)),
      price: money(evidence.promotionAmount),
    }
    const date = formatDateShort(evidence.raisedAt)
    return date
      ? t('fakeDiscounts.findings.priceRaised', { ...params, date })
      : t('fakeDiscounts.findings.priceRaisedNoDate', params)
  }

  function inflatedText(): string | null {
    if (!evidence || !item.types.includes('INFLATED_OLD_PRICE')) return null
    const old = evidence.claimedOldAmount
    const highest = evidence.highestPriceBefore
    const excess = old && highest ? ((old - highest) / highest) * 100 : null
    return t('fakeDiscounts.findings.inflatedOldPrice', {
      oldPrice: money(old),
      highest: money(highest),
      percent: orEmpty(formatPercent(excess)),
    })
  }

  const facts: FakeDiscountFact[] = [
    { labelKey: 'fakeDiscounts.details.promotionStartedAt', value: orEmpty(formatDateTime(evidence?.promotionStartedAt)) },
    ...(item.detectionsCount > 1
      ? [{ labelKey: 'fakeDiscounts.details.firstPromotionStartedAt', value: orEmpty(formatDateTime(item.firstPromotionStartedAt)) }]
      : []),
    { labelKey: 'fakeDiscounts.details.detectedAt', value: orEmpty(formatDateTime(item.detectedAt)) },
    { labelKey: 'fakeDiscounts.details.lastDetectedAt', value: orEmpty(formatDateTime(item.lastDetectedAt)) },
    { labelKey: 'fakeDiscounts.details.detectionsCount', value: t('fakeDiscounts.details.times', { count: formatInteger(item.detectionsCount) ?? '0' }) },
    { labelKey: 'fakeDiscounts.details.observations', value: t('fakeDiscounts.details.observationsValue', { count: formatInteger(evidence?.observationsBefore) ?? '0' }) },
  ]

  const priceRaised = priceRaisedText()
  const inflated = inflatedText()
  const reviewedBy = review?.reviewedBy?.fullName ?? review?.reviewedBy?.email ?? EMPTY_VALUE

  return (
    <View className="gap-6">
      <View className="gap-3">
        <View className="flex-row items-start gap-3">
          <BaseAvatar name={name} imageUrl={product?.imageUrl} size="xl" square />
          <View className="min-w-0 flex-1 gap-1.5">
            <BaseText tone="highlighted" className="font-semibold">{name}</BaseText>
            {meta ? <BaseText variant="caption" tone="muted" numberOfLines={1}>{meta}</BaseText> : null}
            <View className="flex-row items-center gap-1.5">
              <BaseAvatar name={siteName} imageUrl={site?.logoUrl} size="xs" square className="border-0" />
              <BaseText variant="caption" tone="toned" className="shrink" numberOfLines={1}>{siteName}</BaseText>
            </View>
          </View>
        </View>
        <View className="flex-row flex-wrap gap-1.5">
          <BaseBadge label={t(status.labelKey)} color={status.color} />
          {types.map(type => <BaseBadge key={type.labelKey} label={t(type.labelKey)} color={type.color} />)}
        </View>
        {productUrl
          ? <BaseButton label={t('fakeDiscounts.openOnSite')} icon={IconExternalLink} variant="soft" size="sm" onPress={() => Linking.openURL(productUrl)} />
          : null}
      </View>

      <View className="flex-row flex-wrap gap-3">
        <PriceTile
          label={t('fakeDiscounts.details.promotionPrice')}
          value={money(evidence?.promotionAmount)}
          hint={formatMoney(evidence?.claimedOldAmount, currency)}
          struck
        />
        <PriceTile
          label={t('fakeDiscounts.details.claimedDiscount')}
          value={orEmpty(formatDiscount(evidence?.claimedDiscountPercent))}
          hint={t('fakeDiscounts.details.claimedHint')}
        />
        <PriceTile
          label={t('fakeDiscounts.details.realDiscount')}
          value={orEmpty(formatDiscount(evidence?.realDiscountPercent))}
          hint={t('fakeDiscounts.details.realHint')}
          danger={isFakeDiscount(evidence?.realDiscountPercent)}
        />
        <PriceTile label={t('fakeDiscounts.details.priceRange')} value={priceRange} hint={t('fakeDiscounts.details.priceRangeHint')} />
      </View>

      {priceRaised || inflated
        ? (
            <View className="gap-3">
              <BaseText variant="overline" tone="muted">{t('fakeDiscounts.details.findingsTitle')}</BaseText>
              {priceRaised ? <BaseAlert icon={IconTriangleAlert} color="error" title={t('fakeDiscounts.types.priceRaised')} description={priceRaised} /> : null}
              {inflated ? <BaseAlert icon={IconTriangleAlert} color="warning" title={t('fakeDiscounts.types.inflatedOldPrice')} description={inflated} /> : null}
            </View>
          )
        : null}

      <View className="gap-3">
        <BaseText variant="overline" tone="muted">{t('fakeDiscounts.details.timelineTitle')}</BaseText>
        <View className="rounded-xl border border-default bg-panel">
          {facts.map((fact, index) => (
            <View key={fact.labelKey} className={cn('flex-row items-center justify-between gap-4 px-3.5 py-3', index > 0 && 'border-t border-default')}>
              <BaseText variant="caption" tone="muted" className="shrink">{t(fact.labelKey)}</BaseText>
              <BaseText tone="highlighted" className="text-right" style={{ fontVariant: ['tabular-nums'] }}>{fact.value}</BaseText>
            </View>
          ))}
        </View>
      </View>

      {item.status === 'REVIEWED'
        ? (
            <View className="gap-3">
              <BaseText variant="overline" tone="muted">{t('fakeDiscounts.review.title')}</BaseText>
              <BaseAlert
                icon={IconShieldCheck}
                color="success"
                title={t('fakeDiscounts.review.reviewedBy', { name: reviewedBy, date: orEmpty(formatDateTime(review?.reviewedAt)) })}
                description={review?.note ?? t('fakeDiscounts.review.noNote')}
              />
            </View>
          )
        : null}
    </View>
  )
}

/** Half-width tile of the price grid: label, value, hint (or the struck-through old price) */
function PriceTile({ label, value, hint, struck = false, danger = false }: FakeDiscountPriceTileProps) {
  return (
    <View className="min-w-[45%] flex-1 basis-[45%] gap-1 rounded-xl border border-default bg-panel p-3">
      <BaseText variant="caption" tone="muted" numberOfLines={1}>{label}</BaseText>
      <BaseText
        tone={danger ? 'error' : 'highlighted'}
        className="font-semibold"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        style={{ fontVariant: ['tabular-nums'] }}
      >
        {value}
      </BaseText>
      {hint ? <BaseText variant="caption" tone={struck ? 'dimmed' : 'muted'} className={cn(struck && 'line-through')} numberOfLines={2}>{hint}</BaseText> : null}
    </View>
  )
}
