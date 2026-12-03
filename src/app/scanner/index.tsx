import { CameraView, scanFromURLAsync, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera'
import * as ImagePicker from 'expo-image-picker'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { View } from 'react-native'
import { PROMOTION_CHECK_DEFAULT_PHOTO_TYPE, PROMOTION_CHECK_PATH, PROMOTION_CHECK_PHOTO_QUALITY } from '~/constants/promotion-check'
import { SCANNER_BARCODE_TYPES } from '~/constants/scanner'
import { ScannerOverlay } from '~/features/scanner/ScannerOverlay'
import { ScannerPermission } from '~/features/scanner/ScannerPermission'
import type { PromotionCheckRouteParams } from '~/types/promotion-check'

/**
 * Full-screen scanner, opened by the round button in the tab bar (like banking apps).
 * A QR / barcode in the frame is checked at once (no AI); the shutter takes a photo of the price tag for the AI check.
 * A gallery photo is scanned for a code first, and sent as a photo when it has none.
 */
export default function ScannerScreen() {
  const { t } = useTranslation()
  const [permission, requestPermission] = useCameraPermissions()
  const [torch, setTorch] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const handled = useRef(false)
  const camera = useRef<CameraView>(null)

  function close() {
    if (router.canGoBack()) router.back()
  }

  /** Closes the scanner and opens the check; `at` makes scanning the same thing again a new check */
  function finish(scan: Omit<PromotionCheckRouteParams, 'at'>) {
    if (handled.current) return
    handled.current = true
    setTorch(false)
    close()
    router.navigate({ pathname: PROMOTION_CHECK_PATH, params: { ...scan, at: String(Date.now()) } })
  }

  function onScanned(result: BarcodeScanningResult) {
    if (result.data) finish({ code: result.data })
  }

  async function capture() {
    if (busy || !camera.current) return
    setMessage(null)
    setBusy(true)
    try {
      const picture = await camera.current.takePictureAsync({ quality: PROMOTION_CHECK_PHOTO_QUALITY })
      finish({ photo: picture.uri, photoType: PROMOTION_CHECK_DEFAULT_PHOTO_TYPE })
    }
    catch {
      setMessage(t('scanner.captureFailed'))
    }
    finally {
      setBusy(false)
    }
  }

  async function pickImage() {
    setMessage(null)
    const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: PROMOTION_CHECK_PHOTO_QUALITY })
    const asset = picked.canceled ? null : picked.assets[0]
    if (!asset) return
    setBusy(true)
    try {
      const [found] = await scanFromURLAsync(asset.uri, SCANNER_BARCODE_TYPES).catch(() => [])
      finish(found?.data
        ? { code: found.data }
        : { photo: asset.uri, photoType: asset.mimeType ?? PROMOTION_CHECK_DEFAULT_PHOTO_TYPE })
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
        ref={camera}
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
        onCapture={capture}
      />
    </View>
  )
}
