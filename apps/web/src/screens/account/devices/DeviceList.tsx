import type { ReportedDevice } from '@block-apps/api'
import { useCurrentTime } from '../../../hooks/useCurrentTime'
import { DeviceCard } from './DeviceCard'

type DeviceListProps = {
  readonly devices: readonly ReportedDevice[]
}

export function DeviceList({ devices }: DeviceListProps) {
  const now = useCurrentTime()

  return (
    <>
      <p className="account-note">
        O estado é o do último acesso de cada aparelho. O app informa quando é aberto, e a extensão, enquanto
        o navegador está em uso. Ainda não dá para tirar um aparelho da lista.
      </p>
      <ul className="devices">
        {devices.map((device) => (
          <DeviceCard key={device.deviceId} device={device} now={now} />
        ))}
      </ul>
    </>
  )
}
