import type { DeviceStatus } from '@block-apps/api'
import { describeAndroidProtection } from './androidProtection'
import type { DeviceProtection } from './DeviceProtection'
import { describeExtensionProtection } from './extensionProtection'
import { describeIosProtection } from './iosProtection'

export function describeDeviceProtection(device: DeviceStatus): DeviceProtection {
  switch (device.platform) {
    case 'android':
      return describeAndroidProtection(device.adminActive)
    case 'extension':
      return describeExtensionProtection(device.incognitoAllowed)
    case 'ios':
      return describeIosProtection(device.adminActive)
  }
}
