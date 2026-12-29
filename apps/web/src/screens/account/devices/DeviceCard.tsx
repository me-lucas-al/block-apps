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
    <li className="card device" data-protection={protection.state}>
      <header className="device__heading">
        <h2>{PLATFORM_NAMES[device.platform]}</h2>
        <p className="badge">{`Final ${abbreviateDeviceId(device.deviceId)}`}</p>
        <DeviceLastSeen lastSeen={device.lastSeen} now={now} />
      </header>
      <div>
        <p className="device__state">{protection.title}</p>
        <p className="muted">{protection.explanation}</p>
      </div>
      {protection.nextStep && (
        <p className={protection.state === 'off' ? 'notice notice--warning' : 'notice'}>
          <span>
            <strong>O que fazer:</strong> {protection.nextStep}
          </span>
        </p>
      )}
    </li>
  )
}
