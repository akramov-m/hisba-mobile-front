import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert, View } from 'react-native'
import { BaseAlert, BaseButton, BaseInput, BaseText } from '~/components/base'
import { IconCheck, IconCircleCheck, IconCircleX, IconSend, IconShieldCheck } from '~/components/icons'
import {
  FAKE_DISCOUNT_REVIEW_ERROR_KEYS,
  FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH,
  FAKE_DISCOUNT_WARNING_ERROR_KEYS,
} from '~/constants/fake-discounts'
import { useApiError } from '~/hooks/useApiError'
import { useForm } from '~/hooks/useForm'
import { useNumberFormat } from '~/hooks/useNumberFormat'
import { useFakeDiscountQuery } from '~/rest/query/fake-discount/fake-discount.query'
import type { FakeDiscountReviewFormProps, FakeDiscountReviewFormValues } from '~/types/fake-discounts'
import { orEmpty } from '~/utils/format'
import { createFakeDiscountReviewSchema } from '~/validate/fake-discounts'

/**
 * Review of a NEW case (web: FakeDiscountReviewForm): optionally warn the seller (asks first, cannot be undone),
 * then mark the case reviewed with an optional note. On success the case turns REVIEWED and this form goes away.
 */
export function FakeDiscountReviewForm({ id }: FakeDiscountReviewFormProps) {
  const { t } = useTranslation()
  const { apiErrorMessageByStatus } = useApiError()
  const { formatDateTime } = useNumberFormat()
  const { useReviewFakeDiscountMutation, useSendFakeDiscountWarningMutation } = useFakeDiscountQuery()
  const review = useReviewFakeDiscountMutation()
  const warning = useSendFakeDiscountWarningMutation()
  const form = useForm<FakeDiscountReviewFormValues>({ note: '' })
  const [sentAt, setSentAt] = useState<string | null>(null)
  const busy = review.isPending || warning.isPending

  function sendWarning() {
    if (warning.isPending || sentAt) return
    warning.mutate(id, { onSuccess: response => setSentAt(response.sentAt) })
  }

  function askToSendWarning() {
    if (busy || sentAt) return
    review.reset()
    warning.reset()
    Alert.alert(t('fakeDiscounts.warning.confirmTitle'), t('fakeDiscounts.warning.confirmText'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('fakeDiscounts.warning.confirmSubmit'), onPress: sendWarning },
    ])
  }

  function submit() {
    warning.reset()
    form.validate(createFakeDiscountReviewSchema(key => t(key)), data => review.mutate({ id, body: { note: data.note || undefined } }))
  }

  return (
    <View className="gap-4 border-t border-default pt-6">
      <BaseText variant="overline" tone="muted">{t('fakeDiscounts.review.title')}</BaseText>
      {review.isError
        ? <BaseAlert icon={IconCircleX} color="error" title={apiErrorMessageByStatus(review.error, FAKE_DISCOUNT_REVIEW_ERROR_KEYS)} />
        : null}
      {warning.isError
        ? <BaseAlert icon={IconCircleX} color="error" title={apiErrorMessageByStatus(warning.error, FAKE_DISCOUNT_WARNING_ERROR_KEYS)} />
        : null}
      {sentAt
        ? (
            <BaseAlert
              icon={IconCircleCheck}
              color="success"
              title={t('fakeDiscounts.warning.success')}
              description={t('fakeDiscounts.warning.successHint', { time: orEmpty(formatDateTime(sentAt)) })}
            />
          )
        : null}
      <BaseInput
        label={t('fakeDiscounts.review.noteLabel')}
        value={form.values.note}
        onChangeText={value => form.setValue('note', value)}
        error={form.errors.note}
        help={t('fakeDiscounts.review.noteHelp')}
        placeholder={t('fakeDiscounts.review.notePlaceholder')}
        maxLength={FAKE_DISCOUNT_REVIEW_NOTE_MAX_LENGTH}
        editable={!busy}
        multiline
      />
      <View className="gap-2">
        <BaseButton
          label={sentAt ? t('fakeDiscounts.warning.sent') : t('fakeDiscounts.warning.send')}
          icon={sentAt ? IconCheck : IconSend}
          variant="soft"
          loading={warning.isPending}
          disabled={busy || Boolean(sentAt)}
          onPress={askToSendWarning}
          block
        />
        <BaseButton
          label={t('fakeDiscounts.review.submit')}
          icon={IconShieldCheck}
          loading={review.isPending}
          disabled={warning.isPending}
          onPress={submit}
          block
        />
      </View>
    </View>
  )
}
