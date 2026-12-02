import { router } from 'expo-router'
import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FlatList, RefreshControl, View } from 'react-native'
import { BaseEmptyState, BaseScreen, BaseSkeleton } from '~/components/base'
import { ListFooter } from '~/components/common/ListFooter'
import { LoadError } from '~/components/common/LoadError'
import { IconShieldCheck } from '~/components/icons'
import { FAKE_DISCOUNT_ROLES } from '~/constants/common/auth'
import {
  FAKE_DISCOUNT_LOAD_ERROR_KEYS,
  FAKE_DISCOUNTS_ALL_SITES,
  FAKE_DISCOUNTS_DEFAULT_STATUS,
  FAKE_DISCOUNTS_DEFAULT_TYPE,
  FAKE_DISCOUNTS_END_THRESHOLD,
  FAKE_DISCOUNTS_PAGE_SIZE,
  FAKE_DISCOUNTS_SKELETON_ROWS,
} from '~/constants/fake-discounts'
import { FakeDiscountCard } from '~/features/fake-discounts/FakeDiscountCard'
import { FakeDiscountsFilters } from '~/features/fake-discounts/FakeDiscountsFilters'
import { FakeDiscountsNoAccess } from '~/features/fake-discounts/FakeDiscountsNoAccess'
import { useApiError } from '~/hooks/useApiError'
import { useAuth } from '~/hooks/useAuth'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTabBarSpace } from '~/hooks/useTabBarSpace'
import { useTheme } from '~/hooks/useTheme'
import { useFakeDiscountQuery } from '~/rest/query/fake-discount/fake-discount.query'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { FakeDiscountListParams } from '~/types/fake-discount'
import type { FakeDiscountSiteChip, FakeDiscountStatusFilter, FakeDiscountTypeFilter } from '~/types/fake-discounts'
import { hasRole } from '~/utils/auth'

/**
 * Fake discounts (web: /fake-discounts), employees and admins only: an endless list of detected cases.
 * The page owns the access check, the filters and the query; card, filters and the no-access state live in features/fake-discounts.
 */
export default function FakeDiscountsScreen() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const tabBarSpace = useTabBarSpace()
  const { user, ready } = useAuth()
  const { apiErrorMessageByStatus } = useApiError()
  const { formatInteger } = useNumberFormat()
  const { useSiteListQuery } = useSiteQuery()
  const { useFakeDiscountListQuery } = useFakeDiscountQuery()
  const allowed = hasRole(user, FAKE_DISCOUNT_ROLES)

  const [status, setStatus] = useState<FakeDiscountStatusFilter>(FAKE_DISCOUNTS_DEFAULT_STATUS)
  const [siteId, setSiteId] = useState(FAKE_DISCOUNTS_ALL_SITES)
  const [type, setType] = useState<FakeDiscountTypeFilter>(FAKE_DISCOUNTS_DEFAULT_TYPE)

  const filters = useMemo<Omit<FakeDiscountListParams, 'page'>>(() => ({
    status: status === 'all' ? undefined : status,
    siteId: siteId === FAKE_DISCOUNTS_ALL_SITES ? undefined : siteId,
    type: type === 'all' ? undefined : type,
    size: FAKE_DISCOUNTS_PAGE_SIZE,
  }), [status, siteId, type])

  const list = useFakeDiscountListQuery(filters, allowed)
  const sites = useSiteListQuery()

  const items = useMemo(() => list.data?.pages.flatMap(page => page.items) ?? [], [list.data])
  const total = list.data?.pages[0]?.totalElements ?? null
  const filtered = Boolean(filters.siteId || filters.type)

  const siteChips = useMemo<FakeDiscountSiteChip[]>(() => [
    { value: FAKE_DISCOUNTS_ALL_SITES, label: t('fakeDiscounts.filters.allSites') },
    ...(sites.data ?? []).map(site => ({ value: site.id, label: site.name ?? t('marketplaces.unnamed'), logoUrl: site.logoUrl })),
  ], [sites.data, t])

  const openCase = useCallback((id: string) => {
    router.push({ pathname: '/fake-discounts/[id]', params: { id } })
  }, [])

  if (!ready || !allowed) {
    return (
      <BaseScreen>
        {ready ? <FakeDiscountsNoAccess guest={!user} /> : <BaseSkeleton className="h-48 rounded-xl" />}
      </BaseScreen>
    )
  }

  function loadMore() {
    if (list.hasNextPage && !list.isFetchingNextPage && !list.isError) list.fetchNextPage()
  }

  function renderEmpty() {
    if (list.isPending) {
      return (
        <View className="gap-3">
          {Array.from({ length: FAKE_DISCOUNTS_SKELETON_ROWS }, (_, index) => <BaseSkeleton key={index} className="h-44 rounded-2xl" />)}
        </View>
      )
    }
    if (list.isError) {
      return (
        <LoadError
          title={t('fakeDiscounts.loadError')}
          message={apiErrorMessageByStatus(list.error, FAKE_DISCOUNT_LOAD_ERROR_KEYS)}
          onRetry={() => list.refetch()}
        />
      )
    }
    return (
      <BaseEmptyState
        icon={IconShieldCheck}
        title={filtered ? t('fakeDiscounts.noResults') : t('fakeDiscounts.empty')}
        description={filtered ? t('fakeDiscounts.noResultsHint') : t('fakeDiscounts.emptyHint')}
      />
    )
  }

  return (
    <FlatList
      className="flex-1 bg-page"
      contentContainerClassName="gap-3 p-4"
      contentContainerStyle={{ paddingBottom: 32 + tabBarSpace }}
      showsVerticalScrollIndicator={false}
      data={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <FakeDiscountCard item={item} onOpen={openCase} />}
      ListHeaderComponent={(
        <FakeDiscountsFilters
          status={status}
          onStatusChange={setStatus}
          siteId={siteId}
          onSiteChange={setSiteId}
          siteChips={siteChips}
          type={type}
          onTypeChange={setType}
          countLabel={total === null ? null : t('fakeDiscounts.count', { count: formatInteger(total) ?? String(total) })}
        />
      )}
      ListEmptyComponent={renderEmpty()}
      ListFooterComponent={<ListFooter loadingMore={list.isFetchingNextPage} reachedEnd={!list.hasNextPage && !list.isPending} shown={items.length} />}
      onEndReached={loadMore}
      onEndReachedThreshold={FAKE_DISCOUNTS_END_THRESHOLD}
      refreshControl={(
        <RefreshControl
          refreshing={list.isRefetching && !list.isFetchingNextPage}
          onRefresh={() => {
            list.refetch()
          }}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      )}
      contentInsetAdjustmentBehavior="automatic"
      initialNumToRender={6}
      windowSize={9}
    />
  )
}
