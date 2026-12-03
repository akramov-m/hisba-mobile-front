import type { IconComponent } from './common'

export interface ScannerOverlayProps {
  torch: boolean
  /** Text under the frame: the hint, or a message (e.g. "no code in the photo") */
  message: string
  /** true while a gallery image is being read */
  busy: boolean
  onClose: () => void
  onToggleTorch: () => void
  onPickImage: () => void
  /** Take a photo of the price tag for the AI check */
  onCapture: () => void
}

export interface ScannerPermissionProps {
  /** false when the user denied it for good: only the system settings can turn it on */
  canAskAgain: boolean
  onRequest: () => void
  onClose: () => void
}

export interface OverlayButtonProps {
  icon: IconComponent
  label: string
  onPress: () => void
  disabled?: boolean
  active?: boolean
}
