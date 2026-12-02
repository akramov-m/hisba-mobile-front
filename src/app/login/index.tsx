import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { BaseButton, BaseScreen, BaseText } from '~/components/base'
import { AuthCard } from '~/components/common/AuthCard'
import { REGISTER_PATH } from '~/constants/common/auth'
import { HOME_PATH } from '~/constants/common/layout'
import { LoginForm } from '~/features/login/LoginForm'

/** Opened as a modal from Settings. Closes itself after sign-in (back to where it was opened). */
export default function LoginScreen() {
  const { t } = useTranslation()

  function close() {
    if (router.canGoBack()) router.back()
    else router.replace(HOME_PATH)
  }

  return (
    <BaseScreen>
      <AuthCard
        title={t('login.title')}
        description={t('login.description')}
        footer={(
          <>
            <BaseText tone="muted">{t('login.noAccount')}</BaseText>
            <BaseButton variant="ghost" label={t('login.toRegister')} onPress={() => router.replace(REGISTER_PATH)} className="px-2" />
          </>
        )}
      >
        <LoginForm onSuccess={close} />
      </AuthCard>
    </BaseScreen>
  )
}
