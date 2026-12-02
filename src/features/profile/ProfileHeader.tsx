import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAvatar, BaseButton, BasePanel, BaseText } from '~/components/base'
import { IconCircleUser, IconLogIn, IconUserPlus } from '~/components/icons'
import { LOGIN_PATH, REGISTER_PATH, USER_ROLES } from '~/constants/common/auth'
import { useAuth } from '~/hooks/useAuth'
import { useTheme } from '~/hooks/useTheme'

/** Top of the profile: the user (name, e-mail, role) or, for a guest, sign in / sign up */
export function ProfileHeader() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { user } = useAuth()

  if (!user) {
    return (
      <BasePanel>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <View className="size-12 items-center justify-center rounded-full bg-elevated">
              <IconCircleUser size={28} color={colors.textMuted} strokeWidth={1.6} />
            </View>
            <View className="min-w-0 flex-1">
              <BaseText variant="h3">{t('profile.guest')}</BaseText>
              <BaseText variant="caption" tone="muted">{t('profile.guestDescription')}</BaseText>
            </View>
          </View>
          <View className="gap-2">
            <BaseButton label={t('auth.signIn')} icon={IconLogIn} onPress={() => router.push(LOGIN_PATH)} block />
            <BaseButton label={t('login.toRegister')} icon={IconUserPlus} variant="soft" onPress={() => router.push(REGISTER_PATH)} block />
          </View>
        </View>
      </BasePanel>
    )
  }

  const role = USER_ROLES[user.role] ? t(USER_ROLES[user.role].labelKey) : null

  return (
    <BasePanel>
      <View className="flex-row items-center gap-3">
        <BaseAvatar name={user.fullName} size="lg" />
        <View className="min-w-0 flex-1">
          <BaseText variant="h3" numberOfLines={1}>{user.fullName}</BaseText>
          <BaseText variant="caption" tone="muted" numberOfLines={1}>{user.email}</BaseText>
          {role ? <BaseText variant="caption" tone="primary" className="mt-0.5 font-semibold">{role}</BaseText> : null}
        </View>
      </View>
    </BasePanel>
  )
}
