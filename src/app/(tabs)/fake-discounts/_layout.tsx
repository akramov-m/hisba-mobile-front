import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { HeaderAccount } from '~/components/common/HeaderAccount'
import { useTheme } from '~/hooks/useTheme'

/** Stack inside the employee-only "Control" tab: fake discounts list → one case, tab bar stays visible */
export default function FakeDiscountsLayout() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.page },
        headerTintColor: colors.textHighlighted,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.page },
      }}
    >
      <Stack.Screen name="index" options={{ title: t('fakeDiscounts.title'), headerRight: () => <HeaderAccount /> }} />
      <Stack.Screen name="[id]/index" options={{ title: t('fakeDiscounts.detailTitle') }} />
    </Stack>
  )
}
