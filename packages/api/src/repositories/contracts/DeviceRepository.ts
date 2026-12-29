export type DevicePlatform = 'android' | 'ios' | 'extension'

export type DeviceStatus = {
  readonly deviceId: string
  readonly platform: DevicePlatform
  readonly incognitoAllowed: boolean | null
  readonly adminActive: boolean | null
}

export type ReportedDevice = DeviceStatus & { readonly lastSeen: string }

export interface ReportedDeviceReader {
  listDevices(): Promise<readonly ReportedDevice[]>
}

export interface DeviceRepository {
  reportStatus(status: DeviceStatus): Promise<void>
}
