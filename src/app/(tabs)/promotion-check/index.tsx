import type { AxiosError } from 'axios'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAlert, BaseButton, BaseScreen } from '~/components/base'
import { IconCircleX, IconScanQrCode, IconTriangleAlert } from '~/components/icons'
import {
  PROMOTION_CHECK_DEFAULT_PHOTO_TYPE,
  PROMOTION_CHECK_ERRORS,
  PROMOTION_CHECK_PHOTO_NAME,
} from '~/constants/promotion-check'
import { SCANNER_PATH } from '~/constants/scanner'
import { PromotionCheckAnalysis } from '~/features/promotion-check/PromotionCheckAnalysis'
import { PromotionCheckAnalyzing } from '~/features/promotion-check/PromotionCheckAnalyzing'
import { PromotionCheckCandidates } from '~/features/promotion-check/PromotionCheckCandidates'
import { PromotionCheckConclusion } from '~/features/promotion-check/PromotionCheckConclusion'
import { PromotionCheckProduct } from '~/features/promotion-check/PromotionCheckProduct'
import { PromotionCheckRules } from '~/features/promotion-check/PromotionCheckRules'
import { PromotionCheckStart } from '~/features/promotion-check/PromotionCheckStart'
import { useCheckQuery } from '~/rest/query/check/check.query'
import type { CheckApiError, CheckErrorCode, CheckReport } from '~/types/check'
import type { PromotionCheckRouteParams } from '~/types/promotion-check'
import { cn } from '~/utils/cn'

function isKnownError(code: string): code is CheckErrorCode {
  return code in PROMOTION_CHECK_ERRORS
}

/**
 * Promotion check (web: /promotion-check). The scanner opens it with `?code=` (scanned QR / barcode → instant check)
 * or `?photo=` (a price-tag photo → AI check, 2–5 s). The page owns the request and the last result;
 * after `ambiguous_product` the chosen candidate is checked again through /manual.
 */
export default function PromotionCheckScreen() {
  const { t } = useTranslation()
  const params = useLocalSearchParams<PromotionCheckRouteParams>()
  const { useCheckCodeMutation, useCheckPhotoMutation, useCheckManualMutation } = useCheckQuery()
  const codeCheck = useCheckCodeMutation()
  const photoCheck = useCheckPhotoMutation()
  const manualCheck = useCheckManualMutation()

  const [report, setReport] = useState<CheckReport | null>(null)
  const [error, setError] = useState<AxiosError<CheckApiError> | null>(null)
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [pendingCandidate, setPendingCandidate] = useState<string | null>(null)
  /** The scan already checked, so a re-render does not send it again */
  const lastScan = useRef<string | null>(null)

  async function run(request: () => Promise<CheckReport>) {
    setError(null)
    try {
      setReport(await request())
    }
    catch (caught) {
      setError(caught as AxiosError<CheckApiError>)
    }
  }

  useEffect(() => {
    const { code, photo, photoType, at } = params
    if (!code && !photo) return
    const scan = `${at ?? ''}|${code ?? ''}|${photo ?? ''}`
    if (lastScan.current === scan) return
    lastScan.current = scan
    setReport(null)
    setPhotoUri(photo ?? null)
    if (photo) {
      run(() => photoCheck.mutateAsync({ uri: photo, name: PROMOTION_CHECK_PHOTO_NAME, type: photoType || PROMOTION_CHECK_DEFAULT_PHOTO_TYPE }))
    }
    else if (code) {
      run(() => codeCheck.mutateAsync({ text: code }))
    }
    // Only a new scan (new params) starts a check; the mutation objects change on every render
  }, [params.at, params.code, params.photo, params.photoType])

  async function selectCandidate(productId: string) {
    const claim = report?.claim
    setPendingCandidate(productId)
    await run(() => manualCheck.mutateAsync({
      productId,
      oldPrice: claim?.oldPrice,
      newPrice: claim?.newPrice,
      discountPercent: claim?.discountPercent,
      currency: claim?.currency,
    }))
    setPendingCandidate(null)
  }

  function errorMessage(value: AxiosError<CheckApiError>): string {
    const data = value.response?.data
    if (data?.error && isKnownError(data.error)) return t(PROMOTION_CHECK_ERRORS[data.error].messageKey)
    return data?.detail ?? t('errors.network')
  }

  const scan = () => router.push(SCANNER_PATH)
  const analyzing = codeCheck.isPending || photoCheck.isPending
  const showCandidates = report?.verdict === 'ambiguous_product' && report.candidates.length > 0

  if (analyzing) {
    return (
      <BaseScreen>
        <PromotionCheckAnalyzing photoUri={photoUri} />
      </BaseScreen>
    )
  }

  if (!report && !error) {
    return (
      <BaseScreen>
        <PromotionCheckStart onScan={scan} />
      </BaseScreen>
    )
  }

  return (
    <BaseScreen>
      {error ? <BaseAlert icon={IconCircleX} color="error" title={t('promotionCheck.errors.title')} description={errorMessage(error)} /> : null}

      {report
        ? (
            <View className={cn('gap-4', manualCheck.isPending && 'opacity-60')}>
              <PromotionCheckConclusion report={report} />
              {report.needsReview
                ? <BaseAlert icon={IconTriangleAlert} color="warning" title={t('promotionCheck.review.title')} description={t('promotionCheck.review.description')} />
                : null}
              {showCandidates ? <PromotionCheckCandidates candidates={report.candidates} pendingId={pendingCandidate} onSelect={selectCandidate} /> : null}
              {report.analysis ? <PromotionCheckAnalysis analysis={report.analysis} currency={report.claim.currency} /> : null}
              {report.product ? <PromotionCheckProduct product={report.product} /> : null}
              {report.rules.length ? <PromotionCheckRules rules={report.rules} /> : null}
            </View>
          )
        : null}

      <BaseButton label={t('promotionCheck.newCheck')} icon={IconScanQrCode} variant={report ? 'soft' : 'solid'} onPress={scan} block />
    </BaseScreen>
  )
}
