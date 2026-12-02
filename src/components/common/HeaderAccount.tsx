import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Pressable, View } from 'react-native'
import { BaseAvatar } from '~/components/base'
import { IconCircleUser } from '~/components/icons'
import { PROFILE_PATH } from '~/constants/common/layout'
import { useAuth } from '~/hooks/useAuth'
import { useTheme } from '~/hooks/useTheme'

/**
 * Right side of the tab headers: profile icon (guest) or the user's initials (signed in).
 * Opens the profile: sign in / sign up, account, theme, language.
 * No outer padding: the navigator gives it.
 */
export function HeaderAccount() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { user } = useAuth()

  return (
    <Pressable
      onPress={() => router.push(PROFILE_PATH)}
      accessibilityRole="button"
      accessibilityLabel={user ? t('auth.accountMenu', { name: user.fullName }) : t('profile.title')}
      hitSlop={8}
      className="active:opacity-70"
    >
      {user
        ? <BaseAvatar name={user.fullName} size="sm" />
        : (
            <View className="size-9 items-center justify-center rounded-full border border-default bg-elevated">
              <IconCircleUser size={22} color={colors.textToned} strokeWidth={1.8} />
            </View>
          )}
    </Pressable>
  )
}
