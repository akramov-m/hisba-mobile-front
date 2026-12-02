import { useTranslation } from 'react-i18next'
import { BaseButton, BaseEmptyState, BasePanel } from '~/components/base'
import { IconRefresh, IconTriangleAlert } from '~/components/icons'
import type { LoadErrorProps } from '~/types/common'

/** "Could not load" block with a retry button. The page passes translated texts. */
export function LoadError({ title, message, onRetry }: LoadErrorProps) {
  const { t } = useTranslation()

  return (
    <BasePanel>
      <BaseEmptyState
        icon={IconTriangleAlert}
        title={title}
        description={message}
        action={onRetry ? <BaseButton label={t('common.retry')} icon={IconRefresh} variant="soft" onPress={onRetry} /> : undefined}
      />
    </BasePanel>
  )
}
