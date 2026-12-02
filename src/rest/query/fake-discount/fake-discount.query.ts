import type { InfiniteData } from '@tanstack/react-query'
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { fakeDiscountService } from '~/rest/service/fake-discount/fake-discount.service'
import type { ApiError } from '~/types/common'
import type {
  FakeDiscount,
  FakeDiscountListParams,
  FakeDiscountPage,
  FakeDiscountReviewVariables,
  FakeDiscountWarningResponse,
} from '~/types/fake-discount'

export function useFakeDiscountQuery() {
  const queryClient = useQueryClient()

  /** The case as the list already has it, so the detail page opens without a spinner */
  function findInLists(id: string): FakeDiscount | undefined {
    return queryClient.getQueriesData<InfiniteData<FakeDiscountPage>>({ queryKey: ['fake-discount', 'list'] })
      .flatMap(([, data]) => data?.pages.flatMap(page => page.items) ?? [])
      .find(item => item.id === id)
  }

  /**
   * Infinite list for scroll pagination: each page is GET /fake-discounts?page=N (0-based).
   * Filters are in the key, so changing them starts again from page 0. `enabled` is false for users without access.
   */
  const useFakeDiscountListQuery = (filters: Omit<FakeDiscountListParams, 'page'>, enabled: boolean) => useInfiniteQuery<
    FakeDiscountPage,
    AxiosError<ApiError>,
    { pages: FakeDiscountPage[] },
    readonly unknown[],
    number
  >({
    queryKey: ['fake-discount', 'list', filters],
    queryFn: ({ pageParam }) => fakeDiscountService.getPage({ ...filters, page: pageParam }),
    initialPageParam: 0,
    getNextPageParam: last => (last.page + 1 < last.totalPages ? last.page + 1 : undefined),
    enabled,
  })

  const useFakeDiscountDetailQuery = (id: string | null, enabled: boolean) => useQuery<FakeDiscount, AxiosError<ApiError>>({
    queryKey: ['fake-discount', 'detail', id],
    queryFn: () => fakeDiscountService.getById(id ?? ''),
    enabled: enabled && Boolean(id),
    placeholderData: () => (id ? findInLists(id) : undefined),
  })

  const useReviewFakeDiscountMutation = () => useMutation<FakeDiscount, AxiosError<ApiError>, FakeDiscountReviewVariables>({
    mutationFn: fakeDiscountService.review,
    onSuccess: (reviewed) => {
      queryClient.setQueryData(['fake-discount', 'detail', reviewed.id], reviewed)
      return queryClient.invalidateQueries({ queryKey: ['fake-discount', 'list'] })
    },
  })

  const useSendFakeDiscountWarningMutation = () => useMutation<FakeDiscountWarningResponse, AxiosError<ApiError>, string>({
    mutationFn: fakeDiscountService.sendWarning,
  })

  return {
    useFakeDiscountListQuery,
    useFakeDiscountDetailQuery,
    useReviewFakeDiscountMutation,
    useSendFakeDiscountWarningMutation,
  }
}
