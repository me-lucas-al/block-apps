import type { DeviceStore, ReportedDevice } from '../contracts/DeviceStore'

export class ListDevicesUseCase {
  constructor(private readonly deviceStore: DeviceStore) {}

  async listDevices(userId: string): Promise<ReportedDevice[]> {
    const devices = await this.deviceStore.listDevicesByUser(userId)
    return [...devices].sort((first, second) => second.lastSeen.localeCompare(first.lastSeen))
  }
}
