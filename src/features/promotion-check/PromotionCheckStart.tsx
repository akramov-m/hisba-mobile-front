import { useTranslation } from 'react-i18next'
import { BaseButton, BaseEmptyState, BasePanel } from '~/components/base'
import { IconScanLine, IconScanQrCode } from '~/components/icons'
import type { PromotionCheckStartProps } from '~/types/promotion-check'

/** Before the first check: what the scanner can do + the button that opens it */
export function PromotionCheckStart({ onScan }: PromotionCheckStartProps) {
  const { t } = useTranslation()

  return (
    <BasePanel>
      <BaseEmptyState
        icon={IconScanLine}
        title={t('promotionCheck.empty.title')}
        description={t('promotionCheck.empty.description')}
        action={<BaseButton label={t('promotionCheck.scan')} icon={IconScanQrCode} onPress={onScan} />}
      />
    </BasePanel>
  )
}
