import { Tabs } from 'expo-router/js-tabs'
import { useTranslation } from 'react-i18next'
import { Brand } from '~/components/common/Brand'
import { HeaderAccount } from '~/components/common/HeaderAccount'
import { LiquidTabBar } from '~/components/common/LiquidTabBar'
import { TABS } from '~/constants/common/tabs'
import { useTheme } from '~/hooks/useTheme'
import { TabBarSpaceProvider } from '~/providers/TabBarSpaceProvider'

/** Screens that have their own Stack (and header) inside the tab */
const OWN_HEADER = ['marketplaces', 'fake-discounts']

/**
 * Bottom tabs with the floating liquid-glass bar (`LiquidTabBar`). The bar floats over the content,
 * so `TabBarSpaceProvider` tells every tab screen how much bottom space to keep free.
 */
export default function TabsLayout() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <TabBarSpaceProvider>
      <Tabs
        tabBar={props => <LiquidTabBar {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: colors.page },
          headerTintColor: colors.textHighlighted,
          headerShadowVisible: false,
          headerRight: () => <HeaderAccount />,
          headerRightContainerStyle: { paddingRight: 16 },
          headerLeftContainerStyle: { paddingLeft: 16 },
          sceneStyle: { backgroundColor: colors.page },
        }}
      >
        {TABS.map(({ name, labelKey, brandHeader }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title: t(labelKey),
              headerShown: !OWN_HEADER.includes(name),
              ...(brandHeader && { headerTitle: () => <Brand />, headerTitleAlign: 'left' as const }),
            }}
          />
        ))}
      </Tabs>
    </TabBarSpaceProvider>
  )
}
