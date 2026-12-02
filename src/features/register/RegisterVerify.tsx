import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { BaseAlert, BaseButton, BaseCodeInput, BaseText } from '~/components/base'
import { IconArrowLeft, IconCircleX, IconMailCheck } from '~/components/icons'
import { VERIFICATION_CODE_LENGTH } from '~/constants/common/auth'
import { RESEND_TICK_MS, SECONDS_PER_MINUTE, VERIFY_ERROR_KEYS } from '~/constants/register'
import { useApiError } from '~/hooks/useApiError'
import { useForm } from '~/hooks/useForm'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useTheme } from '~/hooks/useTheme'
import { useAuthQuery } from '~/rest/query/auth/auth.query'
import type { RegisterVerifyProps, RegisterVerifyState } from '~/types/register'
import { createVerifySchema } from '~/validate/register'

/** Step 2: the 6-digit code from the e-mail → account created and signed in. Resend after a countdown. */
export function RegisterVerify({ registration, onVerified, onResent, onBack }: RegisterVerifyProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { apiErrorMessageByStatus } = useApiError()
  const { formatDateTime } = useNumberFormat()
  const { useVerifyRegistrationMutation, useResendCodeMutation } = useAuthQuery()
  const verify = useVerifyRegistrationMutation()
  const resend = useResendCodeMutation()
  const form = useForm<RegisterVerifyState>({ code: '' })

  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const ticker = setInterval(() => setNow(Date.now()), RESEND_TICK_MS)
    return () => clearInterval(ticker)
  }, [])

  const resendSecondsLeft = Math.max(0, Math.ceil((new Date(registration.resendAvailableAt).getTime() - now) / 1000))
  const resendCountdown = `${Math.floor(resendSecondsLeft / SECONDS_PER_MINUTE)}:${String(resendSecondsLeft % SECONDS_PER_MINUTE).padStart(2, '0')}`
  const codeExpiresAt = formatDateTime(registration.codeExpiresAt)
  const activeError = verify.error ?? resend.error
  const busy = verify.isPending || resend.isPending

  function submit(code = form.values.code) {
    if (busy) return
    resend.reset()
    form.validate(createVerifySchema(key => t(key)), data => {
      verify.mutate({ email: registration.email, code: data.code }, { onSuccess: onVerified })
    }, { code })
  }

  function resendCode() {
    verify.reset()
    form.setValue('code', '')
    resend.mutate({ email: registration.email }, { onSuccess: onResent })
  }

  return (
    <View className="gap-5">
      <View className="flex-row items-start gap-3 rounded-xl border border-primary/15 bg-primary/5 p-4">
        <View className="size-9 items-center justify-center rounded-lg bg-primary/10">
          <IconMailCheck size={20} color={colors.primary} strokeWidth={2} />
        </View>
        <View className="min-w-0 flex-1 gap-0.5">
          <BaseText tone="highlighted">{t('register.codeSent')}</BaseText>
          <BaseText tone="highlighted" className="font-semibold" numberOfLines={1}>{registration.email}</BaseText>
          {codeExpiresAt ? <BaseText variant="caption" tone="muted">{t('register.codeExpires', { time: codeExpiresAt })}</BaseText> : null}
        </View>
      </View>

      <View className="gap-4">
        {activeError
          ? <BaseAlert icon={IconCircleX} color="error" title={apiErrorMessageByStatus(activeError, VERIFY_ERROR_KEYS)} />
          : null}
        <BaseCodeInput
          label={t('register.code')}
          length={VERIFICATION_CODE_LENGTH}
          value={form.values.code}
          onChange={value => form.setValue('code', value)}
          onComplete={submit}
          error={form.errors.code}
          editable={!busy}
        />
        <BaseButton label={t('register.verify')} loading={verify.isPending} onPress={() => submit()} block />
      </View>

      <View className="gap-1">
        <BaseButton
          variant="ghost"
          label={resendSecondsLeft > 0 ? t('register.resendIn', { time: resendCountdown }) : t('register.resend')}
          loading={resend.isPending}
          disabled={resendSecondsLeft > 0 || busy}
          onPress={resendCode}
          block
        />
        <BaseButton variant="ghost" icon={IconArrowLeft} label={t('register.changeEmail')} disabled={busy} onPress={onBack} block />
      </View>
    </View>
  )
}
