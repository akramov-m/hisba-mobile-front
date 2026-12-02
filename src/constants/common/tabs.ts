import { IconBadgePercent, IconHouse, IconScanQrCode, IconSettings, IconShieldAlert, IconStore } from '~/components/icons'
import { FAKE_DISCOUNT_ROLES } from '~/constants/common/auth'
import type { TabDefinition } from '~/types/common'

/**
 * Bottom tabs, in order: 2 tabs · round scanner button · 2 tabs.
 * `name` is the Expo Router route name inside src/app/(tabs)/:
 * `<folder>/index` for a plain page folder, `<folder>` when the folder has its own _layout.tsx.
 * Employees and admins get "Control" (fake discounts) in place of Settings; settings stay in their profile.
 */
export const TABS: TabDefinition[] = [
  { name: 'dashboard/index', labelKey: 'tabs.home', icon: IconHouse, brandHeader: true },
  { name: 'promotions/index', labelKey: 'tabs.promotions', icon: IconBadgePercent },
  { name: 'promotion-check/index', labelKey: 'tabs.promotionCheck', icon: IconScanQrCode, center: true },
  { name: 'marketplaces', labelKey: 'tabs.marketplaces', icon: IconStore },
  { name: 'settings/index', labelKey: 'tabs.settings', icon: IconSettings, hiddenForRoles: FAKE_DISCOUNT_ROLES },
  { name: 'fake-discounts', labelKey: 'tabs.fakeDiscounts', icon: IconShieldAlert, roles: FAKE_DISCOUNT_ROLES },
]
