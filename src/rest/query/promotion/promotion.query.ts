import { useInfiniteQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { promotionService } from '~/rest/service/promotion/promotion.service'
import type { ApiError } from '~/types/common'
import type { PromotionListParams, PromotionPage } from '~/types/promotion'

export function usePromotionQuery() {
  /**
   * Infinite list for scroll pagination: each page is GET /promotions?page=N (0-based).
   * Filters are in the key, so changing them starts again from page 0.
   */
  const usePromotionListQuery = (filters: Omit<PromotionListParams, 'page'>) => useInfiniteQuery<
    PromotionPage,
    AxiosError<ApiError>,
    { pages: PromotionPage[] },
    readonly unknown[],
    number
  >({
    queryKey: ['promotion', 'list', filters],
    queryFn: ({ pageParam }) => promotionService.getPage({ ...filters, page: pageParam }),
    initialPageParam: 0,
    getNextPageParam: last => (last.page + 1 < last.totalPages ? last.page + 1 : undefined),
  })

  return { usePromotionListQuery }
}
