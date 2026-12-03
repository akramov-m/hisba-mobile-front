import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAvatar, BasePanel, BaseSkeleton, BaseText } from '~/components/base'
import { IconScanLine } from '~/components/icons'
import { useTheme } from '~/hooks/useTheme'
import type { PromotionCheckAnalyzingProps } from '~/types/promotion-check'

/** While hisba-ai works (a photo takes 2–5 s): the photo, what is happening, and the shape of the result */
export function PromotionCheckAnalyzing({ photoUri }: PromotionCheckAnalyzingProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <BasePanel>
      <View className="gap-5" accessibilityLiveRegion="polite">
        <View className="flex-row items-center gap-3">
          {photoUri
            ? <BaseAvatar name={null} imageUrl={photoUri} size="lg" square />
            : (
                <View className="size-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                  <IconScanLine size={22} color={colors.primary} strokeWidth={2} />
                </View>
              )}
          <View className="min-w-0 flex-1">
            <BaseText variant="h3">{t('promotionCheck.conclusion.analyzing')}</BaseText>
            <BaseText variant="caption" tone="muted">
              {photoUri ? t('promotionCheck.conclusion.analyzingHint') : t('promotionCheck.conclusion.analyzingCodeHint')}
            </BaseText>
          </View>
        </View>
        <View className="gap-2.5">
          <BaseSkeleton className="h-6 w-3/4" />
          <BaseSkeleton className="h-4 w-full" />
          <BaseSkeleton className="h-4 w-full" />
          <BaseSkeleton className="h-4 w-2/3" />
        </View>
        <View className="flex-row gap-3">
          {Array.from({ length: 3 }, (_, index) => <BaseSkeleton key={index} className="h-14 flex-1 rounded-xl" />)}
        </View>
      </View>
    </BasePanel>
  )
}
