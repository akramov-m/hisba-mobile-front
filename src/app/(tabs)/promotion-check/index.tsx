import { router, useLocalSearchParams } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { BaseAlert, BaseButton, BasePanel, BaseScreen, BaseText } from '~/components/base'
import { IconScanQrCode } from '~/components/icons'
import { SCANNER_PATH } from '~/constants/scanner'

/**
 * Promotion check. Opened by the scanner with `?code=` (the scanned QR / barcode text).
 * The check itself (hisba-ai /v1/checks/code) comes next; for now the scanned text is shown.
 */
export default function PromotionCheckScreen() {
  const { t } = useTranslation()
  const { code } = useLocalSearchParams<{ code?: string }>()

  return (
    <BaseScreen>
      <BaseText tone="muted">{t('promotionCheck.description')}</BaseText>
      <BaseButton label={t('promotionCheck.scan')} icon={IconScanQrCode} onPress={() => router.push(SCANNER_PATH)} block />
      {code
        ? (
            <BasePanel title={t('promotionCheck.scanned')}>
              <BaseText tone="highlighted" selectable>{code}</BaseText>
            </BasePanel>
          )
        : null}
      {code ? <BaseAlert color="primary" title={t('promotionCheck.resultSoon')} /> : null}
    </BaseScreen>
  )
}
