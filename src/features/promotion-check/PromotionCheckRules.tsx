import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseBadge, BasePanel, BaseText } from '~/components/base'
import { CHECK_RULE_NAMES, CHECK_RULE_STATUSES } from '~/constants/common/check'
import { useTheme } from '~/hooks/useTheme'
import type { PromotionCheckRulesProps } from '~/types/promotion-check'
import { cn } from '~/utils/cn'
import { badgeColorValue } from '~/utils/color'

/** Every rule the check ran: status icon, rule name, status (+ "main" for critical ones), hisba-ai's message */
export function PromotionCheckRules({ rules }: PromotionCheckRulesProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <BasePanel title={t('promotionCheck.rules.title')} bodyClassName="py-1">
      {rules.map((rule, index) => {
        const status = CHECK_RULE_STATUSES[rule.status] ?? CHECK_RULE_STATUSES.inconclusive
        const StatusIcon = status.icon
        const name = CHECK_RULE_NAMES[rule.code]
        return (
          <View key={rule.code} className={cn('flex-row gap-3 py-3', index > 0 && 'border-t border-default')}>
            <View className="pt-0.5">
              <StatusIcon size={18} color={badgeColorValue(colors, status.color)} strokeWidth={2.2} />
            </View>
            <View className="min-w-0 flex-1 gap-1.5">
              <BaseText tone="highlighted" className="font-semibold">{name ? t(name.labelKey) : rule.code}</BaseText>
              <View className="flex-row flex-wrap gap-1.5">
                <BaseBadge label={t(status.labelKey)} color={status.color} />
                {rule.critical ? <BaseBadge label={t('promotionCheck.rules.critical')} /> : null}
              </View>
              <BaseText tone="muted">{rule.message}</BaseText>
            </View>
          </View>
        )
      })}
    </BasePanel>
  )
}
