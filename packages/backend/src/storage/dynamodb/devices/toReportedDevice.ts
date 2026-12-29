import type { ReportedDevice } from '../../../devices/contracts/DeviceStore'

export function toReportedDevice(storedDevice: Record<string, unknown>): ReportedDevice {
  const { deviceId, platform, incognitoAllowed, adminActive, lastSeen } =
    storedDevice as ReportedDevice
  return { deviceId, platform, incognitoAllowed, adminActive, lastSeen }
}
