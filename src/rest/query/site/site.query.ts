import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { siteService } from '~/rest/service/site/site.service'
import type { ApiError } from '~/types/common'
import type { DateRange, Site, SiteDashboard, SitesOverview } from '~/types/site'

export function useSiteQuery() {
  const useSiteListQuery = () => useQuery<Site[], AxiosError<ApiError>>({
    queryKey: ['site', 'list'],
    queryFn: siteService.getAll,
  })

  const useSiteDashboardQuery = (siteId: string | null, range: DateRange) => useQuery<SiteDashboard, AxiosError<ApiError>>({
    queryKey: ['site', 'dashboard', siteId, range.from, range.to],
    queryFn: () => siteService.getDashboard(siteId ?? '', range),
    enabled: Boolean(siteId),
    placeholderData: keepPreviousData,
  })

  const useSiteOverviewQuery = () => useQuery<SitesOverview, AxiosError<ApiError>>({
    queryKey: ['site', 'overview'],
    queryFn: siteService.getOverview,
  })

  return { useSiteListQuery, useSiteDashboardQuery, useSiteOverviewQuery }
}
