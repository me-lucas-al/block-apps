import { useRef } from 'react'
import { useReportedDevices } from '../../../hooks/session/useReportedDevices'
import { summarizeDevices } from '../../../devices/summarizeDevices'
import { DeviceList } from './DeviceList'
import { DeviceListFailure } from './DeviceListFailure'
import { NoDevicesNotice } from './NoDevicesNotice'

type DevicesScreenProps = {
  readonly onSessionEnded: (notice: string) => void
}

export function DevicesScreen({ onSessionEnded }: DevicesScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { deviceList, reloadDevices } = useReportedDevices(onSessionEnded)

  const reloadDevicesKeepingFocus = () => {
    headingRef.current?.focus()
    void reloadDevices()
  }

  return (
    <section className="account-page">
      <h1 ref={headingRef} tabIndex={-1}>
        Aparelhos
      </h1>
      <div role="status">
        {deviceList.status === 'loading' && <p>Carregando aparelhos…</p>}
        {deviceList.status === 'loaded' && <p>{summarizeDevices(deviceList.devices)}</p>}
      </div>
      <div role="alert">
        {deviceList.status === 'failed' && (
          <DeviceListFailure
            failureMessage={deviceList.failureMessage}
            onRetry={reloadDevicesKeepingFocus}
          />
        )}
      </div>
      {deviceList.status === 'loaded' && deviceList.devices.length === 0 && <NoDevicesNotice />}
      {deviceList.status === 'loaded' && deviceList.devices.length > 0 && (
        <DeviceList devices={deviceList.devices} />
      )}
    </section>
  )
}
