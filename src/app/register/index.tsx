import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BaseButton, BaseScreen, BaseText } from '~/components/base'
import { AuthCard } from '~/components/common/AuthCard'
import { LOGIN_PATH } from '~/constants/common/auth'
import { HOME_PATH } from '~/constants/common/layout'
import { RegisterForm } from '~/features/register/RegisterForm'
import { RegisterVerify } from '~/features/register/RegisterVerify'
import type { RegistrationResponse } from '~/types/auth'

/** Two steps on one screen: form → e-mail code. The page owns which step is shown. */
export default function RegisterScreen() {
  const { t } = useTranslation()
  const [registration, setRegistration] = useState<RegistrationResponse | null>(null)
  const [lastEmail, setLastEmail] = useState('')

  function onSent(value: RegistrationResponse) {
    setRegistration(value)
    setLastEmail(value.email)
  }

  function close() {
    if (router.canGoBack()) router.back()
    else router.replace(HOME_PATH)
  }

  return (
    <BaseScreen>
      <AuthCard
        title={registration ? t('register.verifyTitle') : t('register.title')}
        description={registration ? t('register.verifyDescription') : t('register.description')}
        footer={registration
          ? undefined
          : (
              <>
                <BaseText tone="muted">{t('register.hasAccount')}</BaseText>
                <BaseButton variant="ghost" label={t('register.toLogin')} onPress={() => router.replace(LOGIN_PATH)} className="px-2" />
              </>
            )}
      >
        {registration
          ? <RegisterVerify registration={registration} onVerified={close} onResent={setRegistration} onBack={() => setRegistration(null)} />
          : <RegisterForm initialEmail={lastEmail} onSent={onSent} />}
      </AuthCard>
    </BaseScreen>
  )
}
