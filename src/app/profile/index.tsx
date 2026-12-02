import Constants from 'expo-constants'
import { useTranslation } from 'react-i18next'
import { BaseButton, BaseScreen, BaseText } from '~/components/base'
import { IconLogOut } from '~/components/icons'
import { BRAND_NAME } from '~/constants/common/brand'
import { LocaleSection } from '~/features/profile/LocaleSection'
import { ProfileHeader } from '~/features/profile/ProfileHeader'
import { ThemeSection } from '~/features/profile/ThemeSection'
import { useAuth } from '~/hooks/useAuth'
import { useAuthQuery } from '~/rest/query/auth/auth.query'

/**
 * Profile (modal, opened from the header icon): account or sign in / sign up, then app settings.
 * Profile editing is not here because hisba-main has no endpoint for it yet (only GET /users/me).
 */
export default function ProfileScreen() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { useLogoutMutation } = useAuthQuery()
  const logout = useLogoutMutation()
  const version = Constants.expoConfig?.version

  return (
    <BaseScreen>
      <ProfileHeader />
      <BaseText variant="overline" tone="muted" className="mt-2">{t('profile.settings')}</BaseText>
      <LocaleSection />
      <ThemeSection />
      {user
        ? <BaseButton label={t('auth.logout')} icon={IconLogOut} variant="soft" loading={logout.isPending} onPress={() => logout.mutate()} block className="mt-2" />
        : null}
      {version ? <BaseText variant="caption" tone="dimmed" className="mt-2 text-center">{`${BRAND_NAME} ${version}`}</BaseText> : null}
    </BaseScreen>
  )
}
