import { router } from 'expo-router'
import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FlatList, Linking, RefreshControl, View } from 'react-native'
import { BaseEmptyState, BaseSkeleton } from '~/components/base'
import { ListFooter } from '~/components/common/ListFooter'
import { LoadError } from '~/components/common/LoadError'
import { IconTag } from '~/components/icons'
import { AI_CHAT_PATH } from '~/constants/ai-chat'
import {
  PROMOTIONS_ALL_SITES,
  PROMOTIONS_DEFAULT_CURRENCY,
  PROMOTIONS_DEFAULT_DISCOUNT,
  PROMOTIONS_DEFAULT_SORT,
  PROMOTIONS_END_THRESHOLD,
  PROMOTIONS_PAGE_SIZE,
  PROMOTIONS_SEARCH_DEBOUNCE_MS,
  PROMOTIONS_SKELETON_ROWS,
} from '~/constants/promotions'
import { PromotionCard } from '~/features/promotions/PromotionCard'
import { PromotionsFilters } from '~/features/promotions/PromotionsFilters'
import { useApiError } from '~/hooks/useApiError'
import { useDebouncedValue } from '~/hooks/useDebouncedValue'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTabBarSpace } from '~/hooks/useTabBarSpace'
import { useTheme } from '~/hooks/useTheme'
import { usePromotionQuery } from '~/rest/query/promotion/promotion.query'
import { useSiteQuery } from '~/rest/query/site/site.query'
import type { Promotion, PromotionListParams, PromotionSort } from '~/types/promotion'
import type { AiChatRouteParams } from '~/types/ai-chat'
import type { PromotionDiscountFilter, PromotionSiteChip } from '~/types/promotions'

/**
 * Active promotions (web: /promotions), as an endless list: the next page loads while scrolling.
 * The page owns the filters and the query; cards, filters and footer live in features/promotions.
 */
export default function PromotionsScreen() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const tabBarSpace = useTabBarSpace()
  const { apiErrorMessage } = useApiError()
  const { formatInteger, formatMoney, formatPercent } = useNumberFormat()
  const { useSiteListQuery } = useSiteQuery()
  const { usePromotionListQuery } = usePromotionQuery()

  const [search, setSearch] = useState('')
  const [siteId, setSiteId] = useState(PROMOTIONS_ALL_SITES)
  const [minDiscount, setMinDiscount] = useState<PromotionDiscountFilter>(PROMOTIONS_DEFAULT_DISCOUNT)
  const [sort, setSort] = useState<PromotionSort>(PROMOTIONS_DEFAULT_SORT)
  const query = useDebouncedValue(search.trim(), PROMOTIONS_SEARCH_DEBOUNCE_MS)

  const filters = useMemo<Omit<PromotionListParams, 'page'>>(() => ({
    siteId: siteId === PROMOTIONS_ALL_SITES ? undefined : siteId,
    q: query || undefined,
    minDiscount: minDiscount === PROMOTIONS_DEFAULT_DISCOUNT ? undefined : Number(minDiscount),
    sort,
    size: PROMOTIONS_PAGE_SIZE,
  }), [siteId, query, minDiscount, sort])

  const list = usePromotionListQuery(filters)
  const sites = useSiteListQuery()

  const items = useMemo(() => list.data?.pages.flatMap(page => page.items) ?? [], [list.data])
  const total = list.data?.pages[0]?.totalElements ?? null
  const filtered = Boolean(filters.siteId || filters.q || filters.minDiscount)

  const siteChips = useMemo<PromotionSiteChip[]>(() => [
    { value: PROMOTIONS_ALL_SITES, label: t('promotions.filters.allSites') },
    ...(sites.data ?? []).map(site => ({ value: site.id, label: site.name ?? t('marketplaces.unnamed'), logoUrl: site.logoUrl })),
  ], [sites.data, t])

  const openPromotion = useCallback((promotion: Promotion) => {
    if (promotion.product?.url) Linking.openURL(promotion.product.url)
  }, [])

  /** The chat gets the promotion as route params, already formatted for its header card */
  const askAi = useCallback((promotion: Promotion) => {
    const currency = promotion.price?.currency ?? PROMOTIONS_DEFAULT_CURRENCY
    const discount = promotion.price?.discountPercent
    const params: AiChatRouteParams = {
      id: promotion.id,
      name: promotion.product?.name ?? '',
      siteName: promotion.site?.name ?? promotion.product?.siteName ?? '',
      imageUrl: promotion.product?.imageUrl ?? '',
      priceLabel: formatMoney(promotion.price?.amount, currency) ?? '',
      oldPriceLabel: formatMoney(promotion.price?.oldAmount, currency) ?? '',
      discountLabel: discount === null || discount === undefined ? '' : `−${formatPercent(discount)}`,
    }
    router.push({ pathname: AI_CHAT_PATH, params })
  }, [formatMoney, formatPercent])

  function loadMore() {
    if (list.hasNextPage && !list.isFetchingNextPage && !list.isError) list.fetchNextPage()
  }

  function renderEmpty() {
    if (list.isPending) {
      return (
        <View className="gap-3">
          {Array.from({ length: PROMOTIONS_SKELETON_ROWS }, (_, index) => (
            <View key={index} className="flex-row gap-3 rounded-2xl border border-default bg-panel p-3">
              <BaseSkeleton className="size-20 rounded-xl" />
              <View className="flex-1 gap-2 py-1">
                <BaseSkeleton className="h-4 w-11/12" />
                <BaseSkeleton className="h-3 w-1/2" />
                <BaseSkeleton className="mt-auto h-5 w-2/5" />
              </View>
            </View>
          ))}
        </View>
      )
    }
    if (list.isError) {
      return <LoadError title={t('promotions.loadError')} message={apiErrorMessage(list.error)} onRetry={() => list.refetch()} />
    }
    return (
      <BaseEmptyState
        icon={IconTag}
        title={filtered ? t('promotions.noResults') : t('promotions.empty')}
        description={filtered ? t('promotions.noResultsHint') : t('promotions.emptyHint')}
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
      renderItem={({ item }) => <PromotionCard promotion={item} onOpen={openPromotion} onAskAi={askAi} />}
      ListHeaderComponent={(
        <PromotionsFilters
          search={search}
          onSearch={setSearch}
          siteId={siteId}
          onSiteChange={setSiteId}
          siteChips={siteChips}
          minDiscount={minDiscount}
          onDiscountChange={setMinDiscount}
          sort={sort}
          onSortChange={setSort}
          countLabel={total === null ? null : t('promotions.count', { count: formatInteger(total) ?? String(total) })}
        />
      )}
      ListEmptyComponent={renderEmpty()}
      ListFooterComponent={<ListFooter loadingMore={list.isFetchingNextPage} reachedEnd={!list.hasNextPage && !list.isPending} shown={items.length} />}
      onEndReached={loadMore}
      onEndReachedThreshold={PROMOTIONS_END_THRESHOLD}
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
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentInsetAdjustmentBehavior="automatic"
      initialNumToRender={8}
      windowSize={9}
    />
  )
}
