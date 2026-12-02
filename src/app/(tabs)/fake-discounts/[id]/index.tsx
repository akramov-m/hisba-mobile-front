import { useLocalSearchParams } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseScreen, BaseSkeleton } from '~/components/base'
import { LoadError } from '~/components/common/LoadError'
import { FAKE_DISCOUNT_ROLES } from '~/constants/common/auth'
import { FAKE_DISCOUNT_LOAD_ERROR_KEYS } from '~/constants/fake-discounts'
import { FakeDiscountDetails } from '~/features/fake-discounts/FakeDiscountDetails'
import { FakeDiscountReviewForm } from '~/features/fake-discounts/FakeDiscountReviewForm'
import { FakeDiscountsNoAccess } from '~/features/fake-discounts/FakeDiscountsNoAccess'
import { useApiError } from '~/hooks/useApiError'
import { useAuth } from '~/hooks/useAuth'
import { useFakeDiscountQuery } from '~/rest/query/fake-discount/fake-discount.query'
import { hasRole } from '~/utils/auth'

/**
 * One fake discount case (web: the side panel of /fake-discounts): evidence, and for a NEW case the review form.
 * Opens at once with the list's copy of the case, then refreshes it from GET /fake-discounts/{id}.
 */
export default function FakeDiscountScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { t } = useTranslation()
  const { user, ready } = useAuth()
  const { apiErrorMessageByStatus } = useApiError()
  const { useFakeDiscountDetailQuery } = useFakeDiscountQuery()
  const allowed = hasRole(user, FAKE_DISCOUNT_ROLES)
  const detail = useFakeDiscountDetailQuery(id ?? null, allowed)

  if (ready && !allowed) {
    return (
      <BaseScreen>
        <FakeDiscountsNoAccess guest={!user} />
      </BaseScreen>
    )
  }

  if (detail.data) {
    return (
      <BaseScreen refreshing={detail.isRefetching} onRefresh={() => detail.refetch()} className="gap-6">
        <FakeDiscountDetails item={detail.data} />
        {detail.data.status === 'NEW' ? <FakeDiscountReviewForm id={detail.data.id} /> : null}
      </BaseScreen>
    )
  }

  if (detail.isError) {
    return (
      <BaseScreen>
        <LoadError
          title={t('fakeDiscounts.detailLoadError')}
          message={apiErrorMessageByStatus(detail.error, FAKE_DISCOUNT_LOAD_ERROR_KEYS)}
          onRetry={() => detail.refetch()}
        />
      </BaseScreen>
    )
  }

  return (
    <BaseScreen className="gap-6">
      <View className="flex-row gap-3">
        <BaseSkeleton className="size-20 rounded-xl" />
        <View className="flex-1 gap-2 py-1">
          <BaseSkeleton className="h-4 w-11/12" />
          <BaseSkeleton className="h-3 w-1/2" />
          <BaseSkeleton className="h-5 w-2/5" />
        </View>
      </View>
      <View className="flex-row flex-wrap gap-3">
        {Array.from({ length: 4 }, (_, index) => <BaseSkeleton key={index} className="h-20 min-w-[45%] flex-1 rounded-xl" />)}
      </View>
      <BaseSkeleton className="h-48 rounded-xl" />
    </BaseScreen>
  )
}
