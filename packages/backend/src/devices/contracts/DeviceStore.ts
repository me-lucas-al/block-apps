export type DevicePlatform = 'android' | 'ios' | 'extension'

export type DeviceStatus = {
  readonly deviceId: string
  readonly platform: DevicePlatform
  readonly incognitoAllowed: boolean | null
  readonly adminActive: boolean | null
}

export type ReportedDevice = DeviceStatus & { readonly lastSeen: string }

export interface DeviceStore {
  listDevicesByUser(userId: string): Promise<ReportedDevice[]>
  saveStatus(userId: string, status: DeviceStatus, reportedAt: string): Promise<void>
}
