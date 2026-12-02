import { useTranslation } from 'react-i18next'
import { BaseEmptyState, BasePanel } from '~/components/base'
import type { ComingSoonProps } from '~/types/common'

export function ComingSoon({ icon }: ComingSoonProps) {
  const { t } = useTranslation()

  return (
    <BasePanel>
      <BaseEmptyState icon={icon} title={t('comingSoon.title')} description={t('comingSoon.description')} />
    </BasePanel>
  )
}
