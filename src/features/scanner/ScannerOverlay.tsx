import { useTranslation } from 'react-i18next'
import { ActivityIndicator, Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BaseText } from '~/components/base'
import { IconImage, IconX, IconZap, IconZapOff } from '~/components/icons'
import { SCANNER_FRAME_SIZE } from '~/constants/scanner'
import type { OverlayButtonProps, ScannerOverlayProps } from '~/types/scanner'
import { cn } from '~/utils/cn'

/**
 * Drawn over the live camera, so it is always light-on-dark (white / black), whatever the app theme.
 * Top: close · gallery · torch. Middle: the scan frame corners. Under it: hint or message. Bottom: the shutter.
 */
export function ScannerOverlay({ torch, message, busy, onClose, onToggleTorch, onPickImage, onCapture }: ScannerOverlayProps) {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()

  return (
    <View className="absolute inset-0" pointerEvents="box-none">
      <View className="flex-row items-center justify-between px-4" style={{ paddingTop: insets.top + 8 }}>
        <OverlayButton icon={IconX} label={t('scanner.close')} onPress={onClose} />
        <View className="flex-row gap-2">
          <OverlayButton icon={IconImage} label={t('scanner.gallery')} onPress={onPickImage} disabled={busy} />
          <OverlayButton
            icon={torch ? IconZapOff : IconZap}
            label={torch ? t('scanner.torchOff') : t('scanner.torchOn')}
            onPress={onToggleTorch}
            active={torch}
          />
        </View>
      </View>

      <View className="flex-1 items-center justify-center gap-8" pointerEvents="none">
        <View style={{ width: SCANNER_FRAME_SIZE, height: SCANNER_FRAME_SIZE }}>
          <View className="absolute left-0 top-0 size-12 rounded-tl-3xl border-l-4 border-t-4 border-white" />
          <View className="absolute right-0 top-0 size-12 rounded-tr-3xl border-r-4 border-t-4 border-white" />
          <View className="absolute bottom-0 left-0 size-12 rounded-bl-3xl border-b-4 border-l-4 border-white" />
          <View className="absolute bottom-0 right-0 size-12 rounded-br-3xl border-b-4 border-r-4 border-white" />
          {busy ? <View className="flex-1 items-center justify-center"><ActivityIndicator color="white" size="large" /></View> : null}
        </View>
        <BaseText className="px-10 text-center text-h3 font-medium text-white" accessibilityLiveRegion="polite">{message}</BaseText>
      </View>

      <View className="items-center gap-2" style={{ paddingBottom: insets.bottom + 24 }}>
        <Pressable
          onPress={onCapture}
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel={t('scanner.capture')}
          accessibilityState={{ disabled: busy }}
          className={cn('size-[76px] items-center justify-center rounded-full border-4 border-white active:opacity-70', busy && 'opacity-50')}
        >
          <View className="size-[60px] rounded-full bg-white" />
        </Pressable>
        <BaseText variant="caption" className="font-medium text-white">{t('scanner.capture')}</BaseText>
      </View>
    </View>
  )
}

function OverlayButton({ icon: Icon, label, onPress, disabled, active }: OverlayButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected: active }}
      className={cn('size-11 items-center justify-center rounded-full bg-black/35 active:bg-black/55', active && 'bg-white/30', disabled && 'opacity-50')}
    >
      <Icon size={24} color="white" strokeWidth={2} />
    </Pressable>
  )
}
