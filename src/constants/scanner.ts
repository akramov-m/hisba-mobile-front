import type { BarcodeType } from 'expo-camera'

export const SCANNER_PATH = '/scanner'

/** QR on price tags and links; EAN/UPC are the product barcodes */
export const SCANNER_BARCODE_TYPES: BarcodeType[] = ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e', 'code128']

/** Side of the square scan frame, px */
export const SCANNER_FRAME_SIZE = 260
