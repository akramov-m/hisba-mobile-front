import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { BaseButton, BaseEmptyState, BasePanel } from '~/components/base'
import { IconLogIn, IconShieldAlert } from '~/components/icons'
import { LOGIN_PATH } from '~/constants/common/auth'
import type { FakeDiscountsNoAccessProps } from '~/types/fake-discounts'

/** Shown instead of the section to anyone who is not an employee or admin (a guest also gets the sign-in button) */
export function FakeDiscountsNoAccess({ guest }: FakeDiscountsNoAccessProps) {
  const { t } = useTranslation()

  return (
    <BasePanel>
      <BaseEmptyState
        icon={IconShieldAlert}
        title={t('errors.forbidden')}
        description={t('fakeDiscounts.employeesOnly')}
        action={guest ? <BaseButton label={t('auth.signIn')} icon={IconLogIn} onPress={() => router.push(LOGIN_PATH)} /> : undefined}
      />
    </BasePanel>
  )
}
