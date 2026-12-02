import { Pressable, View } from 'react-native'
import { IconScanQrCode } from '~/components/icons'
import type { ScanTabButtonProps } from '~/types/common'

/** The raised round button in the middle of the tab bar (opens the scanner) */
export function ScanTabButton({ label, onPress }: ScanTabButtonProps) {
  return (
    <View className="flex-1 items-center">
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        className="-mt-6 size-16 items-center justify-center rounded-full border-4 border-page bg-primary active:opacity-85"
      >
        <IconScanQrCode size={28} color="white" strokeWidth={2} />
      </Pressable>
    </View>
  )
}
