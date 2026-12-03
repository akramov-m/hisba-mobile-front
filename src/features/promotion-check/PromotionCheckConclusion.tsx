import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseBadge, BasePanel, BaseText } from '~/components/base'
import { CHECK_VERDICTS } from '~/constants/common/check'
import { PROMOTION_CHECK_SOURCES, PROMOTION_CHECK_TONE_TILE } from '~/constants/promotion-check'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import type { PromotionCheckConclusionProps, PromotionCheckFact } from '~/types/promotion-check'
import { cn } from '~/utils/cn'
import { badgeColorValue } from '~/utils/color'
import { orEmpty } from '~/utils/format'

/**
 * The answer (web: PromotionCheckConclusion): verdict icon and badges, hisba-ai's title and summary,
 * the prices it read from the photo / code, and when it was checked.
 */
export function PromotionCheckConclusion({ report }: PromotionCheckConclusionProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { formatMoney, formatDecimalPercent, formatPercent, formatDateTime } = useNumberFormat()

  const verdict = CHECK_VERDICTS[report.verdict] ?? CHECK_VERDICTS.insufficient_data
  const VerdictIcon = verdict.icon
  const { claim } = report
  const source = t((PROMOTION_CHECK_SOURCES[claim.source] ?? PROMOTION_CHECK_SOURCES.manual).labelKey)
  const confidence = report.extraction ? formatPercent(report.extraction.confidence * 100) : null
  const claimProduct = [claim.storeName, claim.brand, claim.model].filter(Boolean).join(' · ') || claim.productName || ''
  const checkedAt = formatDateTime(report.checkedAt)

  const prices: PromotionCheckFact[] = [
    { label: t('promotionCheck.claim.oldPrice'), value: orEmpty(formatMoney(claim.oldPrice, claim.currency)), struck: true },
    { label: t('promotionCheck.claim.newPrice'), value: orEmpty(formatMoney(claim.newPrice, claim.currency)) },
    { label: t('promotionCheck.claim.discountPercent'), value: orEmpty(formatDecimalPercent(claim.discountPercent)) },
  ]

  return (
    <BasePanel>
      <View className="gap-5" accessibilityLiveRegion="polite">
        <View className="flex-row items-start gap-3.5">
          <View className={cn('size-12 items-center justify-center rounded-xl border', PROMOTION_CHECK_TONE_TILE[verdict.color])}>
            <VerdictIcon size={24} color={badgeColorValue(colors, verdict.color)} strokeWidth={2} />
          </View>
          <View className="min-w-0 flex-1 gap-2">
            <View className="flex-row flex-wrap gap-1.5">
              <BaseBadge label={t(verdict.labelKey)} color={verdict.color} />
              <BaseBadge label={source} />
              {confidence ? <BaseBadge label={t('promotionCheck.verdict.confidence', { value: confidence })} /> : null}
            </View>
            <BaseText variant="h2">{report.title}</BaseText>
          </View>
        </View>

        <BaseText tone="toned" className="leading-6">{report.summary}</BaseText>

        <View className="gap-3 rounded-xl border border-default bg-elevated/50 p-3.5">
          <View className="flex-row items-baseline justify-between gap-3">
            <BaseText variant="overline" tone="muted">{t('promotionCheck.conclusion.claimTitle')}</BaseText>
            {claimProduct ? <BaseText variant="caption" tone="muted" className="shrink" numberOfLines={1}>{claimProduct}</BaseText> : null}
          </View>
          <View className="flex-row gap-3">
            {prices.map(price => (
              <View key={price.label} className="min-w-0 flex-1 gap-0.5">
                <BaseText variant="caption" tone="muted" numberOfLines={1}>{price.label}</BaseText>
                <BaseText
                  tone={price.struck ? 'muted' : 'highlighted'}
                  className={cn('font-semibold', price.struck && 'line-through')}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.7}
                  style={{ fontVariant: ['tabular-nums'] }}
                >
                  {price.value}
                </BaseText>
              </View>
            ))}
          </View>
        </View>

        {checkedAt ? <BaseText variant="caption" tone="dimmed">{t('promotionCheck.verdict.checkedAt', { date: checkedAt })}</BaseText> : null}
      </View>
    </BasePanel>
  )
}
