import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAlert, BaseButton, BaseInput, BasePasswordInput } from '~/components/base'
import { IconCircleX, IconMail, IconUser, IconUserPlus } from '~/components/icons'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '~/constants/common/auth'
import { REGISTER_ERROR_KEYS } from '~/constants/register'
import { useApiError } from '~/hooks/useApiError'
import { useForm } from '~/hooks/useForm'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { RegisterFormProps, RegisterFormState } from '~/types/register'
import { createRegisterSchema } from '~/validate/register'

/** Step 1: name, email, password → the backend e-mails a 6-digit code */
export function RegisterForm({ initialEmail, onSent }: RegisterFormProps) {
  const { t } = useTranslation()
  const { apiErrorMessageByStatus } = useApiError()
  const { useRegisterMutation } = useAuthQuery()
  const register = useRegisterMutation()
  const form = useForm<RegisterFormState>({ fullName: '', email: initialEmail, password: '' })
  const busy = register.isPending

  function submit() {
    form.validate(createRegisterSchema(key => t(key)), data => register.mutate(data, { onSuccess: onSent }))
  }

  return (
    <View className="gap-4">
      {register.isError
        ? <BaseAlert icon={IconCircleX} color="error" title={apiErrorMessageByStatus(register.error, REGISTER_ERROR_KEYS)} />
        : null}
      <BaseInput
        label={t('auth.fullName')}
        icon={IconUser}
        value={form.values.fullName}
        onChangeText={value => form.setValue('fullName', value)}
        error={form.errors.fullName}
        placeholder={t('auth.fullNamePlaceholder')}
        autoComplete="name"
        textContentType="name"
        autoCapitalize="words"
        returnKeyType="next"
        editable={!busy}
      />
      <BaseInput
        label={t('auth.email')}
        icon={IconMail}
        value={form.values.email}
        onChangeText={value => form.setValue('email', value)}
        error={form.errors.email}
        help={t('register.emailHint')}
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
        help={t('register.passwordHint', { min: PASSWORD_MIN_LENGTH, max: PASSWORD_MAX_LENGTH })}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={submit}
        editable={!busy}
      />
      <BaseButton label={t('register.submit')} icon={IconUserPlus} loading={busy} onPress={submit} block className="mt-1" />
    </View>
  )
}
