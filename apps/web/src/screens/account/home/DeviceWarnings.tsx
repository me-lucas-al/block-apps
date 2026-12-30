import { PageLink } from '../../../components/layout/PageLink'
import { describeDeviceProtection } from '../../../devices/protection/describeDeviceProtection'
import { useReportedDevices } from '../../../hooks/session/useReportedDevices'
import { PATHS } from '../../../routing/routes'

type DeviceWarningsProps = {
  readonly onSessionLost: (notice: string) => void
}

export function DeviceWarnings({ onSessionLost }: DeviceWarningsProps) {
  const { deviceList } = useReportedDevices(onSessionLost)

  if (deviceList.status === 'loading') return null
  if (deviceList.status === 'failed') {
    return (
      <section className="card stack stack--snug">
        <h2>Não foi possível conferir os aparelhos</h2>
        <PageLink path={PATHS.accountDevices}>Abrir Aparelhos</PageLink>
      </section>
    )
  }

  const warnings = deviceList.devices
    .map((device) => ({ deviceId: device.deviceId, protection: describeDeviceProtection(device) }))
    .filter(({ protection }) => protection.state === 'off')
  if (warnings.length === 0) return null

  return (
    <section className="card stack stack--snug">
      {warnings.map(({ deviceId, protection }) => (
        <div key={deviceId}>
          <h2>{protection.title}</h2>
          <p className="muted">{protection.explanation}</p>
        </div>
      ))}
      <PageLink path={PATHS.accountDevices}>Ver como resolver</PageLink>
    </section>
  )
}
