import { useRef } from 'react'
import { ChromeExtensionInstallCard } from '../../../components/extension/ChromeExtensionInstallCard'
import { ListSkeleton } from '../../../components/feedback/ListSkeleton'
import { LoadFailure } from '../../../components/feedback/LoadFailure'
import { useReportedDevices } from '../../../hooks/session/useReportedDevices'
import { summarizeDevices } from '../../../devices/summarizeDevices'
import { DeviceList } from './DeviceList'
import { NoDevicesNotice } from './NoDevicesNotice'

type DevicesScreenProps = {
  readonly onSessionLost: (notice: string) => void
}

export function DevicesScreen({ onSessionLost }: DevicesScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { deviceList, reloadDevices } = useReportedDevices(onSessionLost)

  const reloadDevicesKeepingFocus = async () => {
    headingRef.current?.focus()
    await reloadDevices()
  }

  return (
    <section className="stack">
      <header className="page-heading">
        <h1 ref={headingRef} tabIndex={-1}>
          Aparelhos
        </h1>
        <p role="status" className="muted">
          {deviceList.status === 'loaded' && summarizeDevices(deviceList.devices)}
        </p>
      </header>
      <div role="alert" className="live-region">
        {deviceList.status === 'failed' && (
          <LoadFailure failureMessage={deviceList.failureMessage} onRetry={reloadDevicesKeepingFocus} />
        )}
      </div>
      {deviceList.status === 'loading' && <ListSkeleton loadingText="Carregando aparelhos…" />}
      {deviceList.status === 'loaded' && deviceList.devices.length === 0 && <NoDevicesNotice />}
      {deviceList.status === 'loaded' && deviceList.devices.length > 0 && (
        <DeviceList devices={deviceList.devices} />
      )}
      <ChromeExtensionInstallCard />
    </section>
  )
}
