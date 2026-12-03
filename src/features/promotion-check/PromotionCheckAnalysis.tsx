import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseStat, BaseText } from '~/components/base'
import { useDate } from '~/hooks/useDate'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import type { PromotionCheckAnalysisProps } from '~/types/promotion-check'
import { orEmpty } from '~/utils/format'

/**
 * The numbers behind the verdict (web: PromotionCheckAnalysis), 2 tiles per row:
 * promo price, shown old price, 30-day lowest price, advertised and real discount.
 */
export function PromotionCheckAnalysis({ analysis, currency }: PromotionCheckAnalysisProps) {
  const { t } = useTranslation()
  const { formatMoney, formatDecimalPercent } = useNumberFormat()
  const { formatDateShort } = useDate()

  const money = (value: string | null) => orEmpty(formatMoney(value, currency))

  const startDate = formatDateShort(analysis.promotionStart)
  const startHint = !startDate
    ? t('promotionCheck.analysis.promotionStartUnknown')
    : analysis.promotionStartObserved
      ? t('promotionCheck.analysis.promotionStart', { date: startDate })
      : t('promotionCheck.analysis.promotionStartAssumed', { date: startDate })

  const windowStart = formatDateShort(analysis.windowStart)
  const windowEnd = formatDateShort(analysis.windowEnd)
  const referenceHint = analysis.referencePrice && windowStart && windowEnd
    ? t('promotionCheck.analysis.referenceWindow', { range: `${windowStart} – ${windowEnd}` })
    : t('promotionCheck.analysis.referenceMissing')

  const advertised = analysis.advertisedDiscountPercent
  const real = analysis.realDiscountPercent
  const realLower = advertised !== null && real !== null && Number(real) < Number(advertised)

  return (
    <View className="flex-row flex-wrap gap-3">
      <BaseStat className="min-w-[45%] flex-1 basis-[45%]" label={t('promotionCheck.analysis.promoPrice')} value={money(analysis.promoPrice)} hint={startHint} />
      <BaseStat
        className="min-w-[45%] flex-1 basis-[45%]"
        label={t('promotionCheck.analysis.shownOldPrice')}
        value={money(analysis.shownOldPrice)}
        hint={t('promotionCheck.analysis.shownOldPriceHint')}
      />
      <BaseStat className="min-w-[45%] flex-1 basis-[45%]" label={t('promotionCheck.analysis.referencePrice')} value={money(analysis.referencePrice)} hint={referenceHint} />
      <BaseStat
        className="min-w-[45%] flex-1 basis-[45%]"
        label={t('promotionCheck.analysis.advertisedDiscount')}
        value={orEmpty(formatDecimalPercent(advertised))}
        hint={t('promotionCheck.analysis.advertisedDiscountHint')}
      />
      <BaseStat
        className="min-w-[45%] flex-1 basis-[45%]"
        label={t('promotionCheck.analysis.realDiscount')}
        value={orEmpty(formatDecimalPercent(real))}
        hintContent={(
          <BaseText variant="caption" tone={realLower ? 'error' : 'dimmed'} className={realLower ? 'font-semibold' : undefined} numberOfLines={2}>
            {t('promotionCheck.analysis.realDiscountHint')}
          </BaseText>
        )}
      />
    </View>
  )
}
