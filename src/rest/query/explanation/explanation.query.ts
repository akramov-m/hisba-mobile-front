import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { explanationService } from '~/rest/service/explanation/explanation.service'
import type { CheckApiError } from '~/types/check'
import type { ExplanationRequest, PromotionExplanation } from '~/types/explanation'

export function useExplanationQuery() {
  /** POST hisba-ai /v1/promotions/{id}/explain. A mutation: every question is a new answer, nothing to cache. */
  const useExplainPromotionMutation = () => useMutation<PromotionExplanation, AxiosError<CheckApiError>, ExplanationRequest>({
    mutationFn: explanationService.explainPromotion,
  })

  return { useExplainPromotionMutation }
}
