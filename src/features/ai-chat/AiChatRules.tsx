import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseText } from '~/components/base'
import { CHECK_RULE_NAMES, CHECK_RULE_STATUSES } from '~/constants/common/check'
import { useTheme } from '~/hooks/useTheme'
import type { AiChatRulesProps } from '~/types/ai-chat'
import { badgeColorValue } from '~/utils/color'

/** The checks behind the verdict: status icon, rule name, hisba-ai's ready Uzbek message. `skipped` rules (not applicable) are hidden. */
export function AiChatRules({ rules }: AiChatRulesProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const shown = rules.filter(rule => rule.status !== 'skipped' && CHECK_RULE_STATUSES[rule.status])

  if (!shown.length) return null

  return (
    <View className="mt-1 gap-3 border-t border-default pt-4">
      <BaseText variant="overline" tone="muted">{t('aiChat.rulesTitle')}</BaseText>
      {shown.map((rule) => {
        const style = CHECK_RULE_STATUSES[rule.status]
        if (!style) return null
        const Icon = style.icon
        const name = CHECK_RULE_NAMES[rule.code]
        return (
          <View key={rule.code} className="flex-row gap-2.5">
            <View className="pt-0.5">
              <Icon size={16} color={badgeColorValue(colors, style.color)} strokeWidth={2.2} />
            </View>
            <View className="min-w-0 flex-1 gap-0.5">
              {name ? <BaseText tone="highlighted" className="font-semibold">{t(name.labelKey)}</BaseText> : null}
              <BaseText variant="caption" tone="toned">{rule.message}</BaseText>
            </View>
          </View>
        )
      })}
    </View>
  )
}
