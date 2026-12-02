import { CameraView, scanFromURLAsync, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera'
import * as ImagePicker from 'expo-image-picker'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { PROMOTION_CHECK_PATH } from '~/constants/promotion-check'
import { SCANNER_BARCODE_TYPES } from '~/constants/scanner'
import { ScannerOverlay } from '~/features/scanner/ScannerOverlay'
import { ScannerPermission } from '~/features/scanner/ScannerPermission'

/**
 * Full-screen scanner, opened by the round button in the tab bar (like banking apps).
 * Scans a QR / barcode from the camera or from a gallery photo, then opens the promotion check with it.
 */
export default function ScannerScreen() {
  const { t } = useTranslation()
  const [permission, requestPermission] = useCameraPermissions()
  const [torch, setTorch] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const handled = useRef(false)

  function close() {
    if (router.canGoBack()) router.back()
  }

  function finish(code: string) {
    if (handled.current) return
    handled.current = true
    setTorch(false)
    close()
    router.navigate({ pathname: PROMOTION_CHECK_PATH, params: { code } })
  }

  function onScanned(result: BarcodeScanningResult) {
    if (result.data) finish(result.data)
  }

  async function pickImage() {
    setMessage(null)
    const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 })
    const uri = picked.canceled ? null : picked.assets[0]?.uri
    if (!uri) return
    setBusy(true)
    try {
      const [found] = await scanFromURLAsync(uri, SCANNER_BARCODE_TYPES)
      if (found?.data) finish(found.data)
      else setMessage(t('scanner.notFound'))
    }
    catch {
      setMessage(t('scanner.notFound'))
    }
    finally {
      setBusy(false)
    }
  }

  if (!permission) {
    return <View className="flex-1 bg-black" />
  }

  if (!permission.granted) {
    return <ScannerPermission canAskAgain={permission.canAskAgain} onRequest={requestPermission} onClose={close} />
  }

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        enableTorch={torch}
        barcodeScannerSettings={{ barcodeTypes: SCANNER_BARCODE_TYPES }}
        onBarcodeScanned={busy ? undefined : onScanned}
      />
      <ScannerOverlay
        torch={torch}
        busy={busy}
        message={message ?? t('scanner.hint')}
        onClose={close}
        onToggleTorch={() => setTorch(current => !current)}
        onPickImage={pickImage}
      />
    </View>
  )
}
