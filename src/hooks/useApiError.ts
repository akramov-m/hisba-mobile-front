import type { AxiosError } from 'axios'
import { useTranslation } from 'react-i18next'
import type { ApiError, ApiErrorMessageKeys } from '~/types/common'

export function useApiError() {
  const { t } = useTranslation()

  /** Backend text (`detail`, or the older `message`), or the network error when the server did not answer */
  function apiErrorMessage(error: AxiosError<ApiError> | null | undefined): string {
    const data = error?.response?.data
    return data?.detail ?? data?.message ?? t('errors.network')
  }

  /** Our translated text for known statuses (login, register), backend text otherwise */
  function apiErrorMessageByStatus(error: AxiosError<ApiError> | null | undefined, messageKeys: ApiErrorMessageKeys): string {
    const status = error?.response?.status
    const key = status === undefined ? undefined : messageKeys[status]?.messageKey
    return key ? t(key) : apiErrorMessage(error)
  }

  return { apiErrorMessage, apiErrorMessageByStatus }
}
