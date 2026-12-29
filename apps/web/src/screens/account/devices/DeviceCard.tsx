import type { DevicePlatform, ReportedDevice } from '@block-apps/api'
import { abbreviateDeviceId } from '../../../devices/abbreviateDeviceId'
import { describeDeviceProtection } from '../../../devices/protection/describeDeviceProtection'
import { DeviceLastSeen } from './DeviceLastSeen'

const PLATFORM_NAMES: Readonly<Record<DevicePlatform, string>> = {
  android: 'Android',
  extension: 'Extensão do navegador',
  ios: 'iPhone',
}

type DeviceCardProps = {
  readonly device: ReportedDevice
  readonly now: Date
}

export function DeviceCard({ device, now }: DeviceCardProps) {
  const protection = describeDeviceProtection(device)

  return (
    <li className="device" data-protection={protection.state}>
      <div className="device-heading">
        <h2>{PLATFORM_NAMES[device.platform]}</h2>
        <p>
          Final <code>{abbreviateDeviceId(device.deviceId)}</code>
        </p>
      </div>
      <DeviceLastSeen lastSeen={device.lastSeen} now={now} />
      <p className="device-state">{protection.title}</p>
      <p>{protection.explanation}</p>
      {protection.nextStep && (
        <p className="device-next-step">
          <strong>O que fazer:</strong> {protection.nextStep}
        </p>
      )}
    </li>
  )
}
