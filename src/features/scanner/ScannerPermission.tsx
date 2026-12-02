import { useTranslation } from 'react-i18next'
import { Linking, View } from 'react-native'
import { BaseButton, BaseEmptyState } from '~/components/base'
import { IconCamera } from '~/components/icons'
import type { ScannerPermissionProps } from '~/types/scanner'

/** Shown instead of the camera until access is granted */
export function ScannerPermission({ canAskAgain, onRequest, onClose }: ScannerPermissionProps) {
  const { t } = useTranslation()

  return (
    <View className="flex-1 justify-center bg-page px-4">
      <BaseEmptyState
        icon={IconCamera}
        title={t('scanner.permissionTitle')}
        description={t('scanner.permissionDescription')}
        action={(
          <View className="items-center gap-2">
            {canAskAgain
              ? <BaseButton label={t('scanner.permissionAllow')} onPress={onRequest} />
              : <BaseButton label={t('scanner.permissionSettings')} onPress={() => Linking.openSettings()} />}
            <BaseButton variant="ghost" label={t('scanner.close')} onPress={onClose} />
          </View>
        )}
      />
    </View>
  )
}
