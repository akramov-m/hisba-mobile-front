import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAlert, BaseButton, BaseInput, BasePasswordInput } from '~/components/base'
import { IconCircleX, IconLogIn, IconMail } from '~/components/icons'
import { LOGIN_ERROR_KEYS } from '~/constants/login'
import { useApiError } from '~/hooks/useApiError'
import { useForm } from '~/hooks/useForm'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { LoginFormProps, LoginFormState } from '~/types/login'
import { createLoginSchema } from '~/validate/login'

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { t } = useTranslation()
  const { apiErrorMessageByStatus } = useApiError()
  const { useLoginMutation } = useAuthQuery()
  const login = useLoginMutation()
  const form = useForm<LoginFormState>({ email: '', password: '' })
  const busy = login.isPending

  function submit() {
    form.validate(createLoginSchema(key => t(key)), data => login.mutate(data, { onSuccess }))
  }

  return (
    <View className="gap-4">
      {login.isError
        ? <BaseAlert icon={IconCircleX} color="error" title={apiErrorMessageByStatus(login.error, LOGIN_ERROR_KEYS)} />
        : null}
      <BaseInput
        label={t('auth.email')}
        icon={IconMail}
        value={form.values.email}
        onChangeText={value => form.setValue('email', value)}
        error={form.errors.email}
        placeholder={t('auth.emailPlaceholder')}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        autoCapitalize="none"
        returnKeyType="next"
        editable={!busy}
      />
      <BasePasswordInput
        label={t('auth.password')}
        value={form.values.password}
        onChangeText={value => form.setValue('password', value)}
        error={form.errors.password}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
        editable={!busy}
      />
      <BaseButton label={t('login.submit')} icon={IconLogIn} loading={busy} onPress={submit} block className="mt-1" />
    </View>
  )
}
