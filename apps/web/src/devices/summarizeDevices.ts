import type { DeviceStatus } from '@block-apps/api'
import { describeDeviceProtection } from './protection/describeDeviceProtection'

function countDevices(quantity: number): string {
  return quantity === 1 ? '1 aparelho' : `${quantity} aparelhos`
}

export function summarizeDevices(devices: readonly DeviceStatus[]): string {
  if (devices.length === 0) return 'Nenhum aparelho ligado à conta.'
  const unprotectedCount = devices.filter(
    (device) => describeDeviceProtection(device).state === 'off',
  ).length
  const total = `${countDevices(devices.length)} na conta`
  if (unprotectedCount === 0) return `${total}.`
  return `${total}, ${unprotectedCount} com proteção desligada.`
}
