import type {
  DeviceRepository,
  DeviceStatus,
  ReportedDevice,
  ReportedDeviceReader,
} from '../../contracts/DeviceRepository'
import type { HttpApiClient } from '../../../http/client/HttpApiClient'

export class HttpDeviceRepository implements DeviceRepository, ReportedDeviceReader {
  constructor(private readonly http: HttpApiClient) {}

  listDevices(): Promise<readonly ReportedDevice[]> {
    return this.http.get<readonly ReportedDevice[]>('/devices')
  }

  async reportStatus(status: DeviceStatus): Promise<void> {
    await this.http.put<void>(`/devices/${encodeURIComponent(status.deviceId)}/status`, {
      platform: status.platform,
      incognitoAllowed: status.incognitoAllowed,
      adminActive: status.adminActive,
    })
  }
}
