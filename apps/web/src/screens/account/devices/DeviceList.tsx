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
      <ul className="stack">
        {devices.map((device) => (
          <DeviceCard key={device.deviceId} device={device} now={now} />
        ))}
      </ul>
      <p className="field__hint">
        O estado é o do último acesso de cada aparelho. O app informa quando é aberto, e a extensão, enquanto
        o navegador está em uso. Ainda não dá para tirar um aparelho da lista.
      </p>
    </>
  )
}
