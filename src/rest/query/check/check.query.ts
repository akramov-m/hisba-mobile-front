import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { checkService } from '~/rest/service/check/check.service'
import type { CheckApiError, CheckCodeRequest, CheckManualRequest, CheckPhotoFile, CheckReport } from '~/types/check'

/** hisba-ai promotion checks. Each check is a mutation: it is a new analysis, not cached data. */
export function useCheckQuery() {
  /** Photo of a price tag / banner / product page: one AI call, 2–5 s */
  const useCheckPhotoMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, CheckPhotoFile>({
    mutationFn: checkService.checkPhoto,
  })

  /** Scanned QR / barcode text: no AI, instant */
  const useCheckCodeMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, CheckCodeRequest>({
    mutationFn: checkService.checkCode,
  })

  /** After `ambiguous_product`: the chosen candidate */
  const useCheckManualMutation = () => useMutation<CheckReport, AxiosError<CheckApiError>, CheckManualRequest>({
    mutationFn: checkService.checkManual,
  })

  return { useCheckPhotoMutation, useCheckCodeMutation, useCheckManualMutation }
}
