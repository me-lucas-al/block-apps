import { LoadFailure } from '../../../components/feedback/LoadFailure'
import { PageLink } from '../../../components/layout/PageLink'
import { abbreviateDeviceId } from '../../../devices/abbreviateDeviceId'
import { PLATFORM_NAMES } from '../../../devices/platformNames'
import { describeDeviceProtection } from '../../../devices/protection/describeDeviceProtection'
import type { DeviceListState } from '../../../hooks/session/useReportedDevices'
import { PATHS } from '../../../routing/routes'
import { NoDevicesNotice } from '../devices/NoDevicesNotice'

type DeviceWarningsProps = {
  readonly deviceList: DeviceListState
  readonly onRetry: () => Promise<void>
}

export function DeviceWarnings({ deviceList, onRetry }: DeviceWarningsProps) {
  if (deviceList.status === 'loading') return null
  if (deviceList.status === 'failed') {
    const failureMessage = `Não foi possível conferir os aparelhos. ${deviceList.failureMessage}`
    return <LoadFailure failureMessage={failureMessage} onRetry={onRetry} />
  }
  if (deviceList.devices.length === 0) return <NoDevicesNotice />

  const warnings = deviceList.devices
    .map((device) => ({ ...device, protection: describeDeviceProtection(device) }))
    .filter(({ protection }) => protection.state === 'off')
  if (warnings.length === 0) return null

  return (
    <section className="card stack">
      {warnings.map(({ deviceId, platform, protection }) => (
        <div key={deviceId}>
          <h2>{protection.title}</h2>
          <p className="field__hint">{`${PLATFORM_NAMES[platform]}, final ${abbreviateDeviceId(deviceId)}`}</p>
          <p className="muted">{protection.explanation}</p>
        </div>
      ))}
      <PageLink path={PATHS.accountDevices}>Ver como resolver</PageLink>
    </section>
  )
}
