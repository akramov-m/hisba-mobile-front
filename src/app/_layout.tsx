import '~/global.css'
import '~/lib/i18n'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useTranslation } from 'react-i18next'
import { useTheme } from '~/hooks/useTheme'
import { AppProviders } from '~/providers/AppProviders'

function RootNavigator() {
  const { t } = useTranslation()
  const { scheme, colors } = useTheme()

  /** Profile, sign in and sign up open over the tabs as a modal with a header (close by swipe or back) */
  const authScreen = {
    headerShown: true,
    presentation: 'modal' as const,
    headerStyle: { backgroundColor: colors.page },
    headerTintColor: colors.textHighlighted,
    headerShadowVisible: false,
  }

  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.page } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="profile/index" options={{ ...authScreen, title: t('profile.title') }} />
        <Stack.Screen name="login/index" options={{ ...authScreen, title: t('auth.signIn') }} />
        <Stack.Screen name="register/index" options={{ ...authScreen, title: t('register.title') }} />
        <Stack.Screen name="ai-chat/index" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="scanner/index" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: 'black' } }} />
      </Stack>
    </>
  )
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  )
}
