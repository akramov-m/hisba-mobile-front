import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { BaseEmptyState, BasePanel, BaseScreen, BaseSkeleton, BaseText } from '~/components/base'
import { LoadError } from '~/components/common/LoadError'
import { IconStore } from '~/components/icons'
import { LIST_SKELETON_ROWS } from '~/constants/common/layout'
import { MarketplaceList } from '~/features/marketplaces/MarketplaceList'
import { useApiError } from '~/hooks/useApiError'
import { useSiteQuery } from '~/rest/query/site/site.query'

export default function MarketplacesScreen() {
  const { t } = useTranslation()
  const { apiErrorMessage } = useApiError()
  const { useSiteListQuery } = useSiteQuery()
  const sites = useSiteListQuery()

  function renderContent() {
    if (sites.isPending) {
      return Array.from({ length: LIST_SKELETON_ROWS }, (_, index) => <BaseSkeleton key={index} className="h-[60px] rounded-xl" />)
    }
    if (sites.isError) {
      return <LoadError title={t('marketplaces.loadError')} message={apiErrorMessage(sites.error)} onRetry={() => sites.refetch()} />
    }
    if (sites.data.length === 0) {
      return (
        <BasePanel>
          <BaseEmptyState icon={IconStore} title={t('marketplaces.empty')} />
        </BasePanel>
      )
    }
    return <MarketplaceList sites={sites.data} onSelect={site => router.push({ pathname: '/marketplaces/[id]', params: { id: site.id } })} />
  }

  return (
    <BaseScreen refreshing={sites.isRefetching} onRefresh={() => sites.refetch()}>
      <BaseText tone="muted">{t('marketplaces.listDescription')}</BaseText>
      {renderContent()}
    </BaseScreen>
  )
}
