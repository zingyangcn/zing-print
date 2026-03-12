export type PrintConfig = {
  fontSize: number
  lineGapMm: number
  barcodeWidth: number
  barcodeHeight: number
  qrcodeWidth: number
  qrcodeHeight: number
  labelWidthMm: number
  labelHeightMm: number
  keepLabelRatio: boolean
}

const KEY = 'print-config'

const defaultConfig: PrintConfig = {
  fontSize: 12,
  lineGapMm: 1,
  barcodeWidth: 50,
  barcodeHeight: 12,
  qrcodeWidth: 20,
  qrcodeHeight: 20,
  labelWidthMm: 60,
  labelHeightMm: 40,
  keepLabelRatio: true
}

export function getConfig(): PrintConfig {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaultConfig, ...JSON.parse(raw) } : defaultConfig
  } catch {
    return defaultConfig
  }
}

export function saveConfig(cfg: Partial<PrintConfig>) {
  const merged = { ...getConfig(), ...cfg }
  localStorage.setItem(KEY, JSON.stringify(merged))
  return merged
}
