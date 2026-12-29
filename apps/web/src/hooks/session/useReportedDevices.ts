import { readAccountDeletionState, type ReportedDevice } from '@block-apps/api'
import { useCallback, useEffect, useRef, useState } from 'react'
import { describeDeviceListFailure } from '../../devices/describeDeviceListFailure'
import { useServices } from '../../services/ServicesContext'
import { useSessionEndCheck } from './useSessionEndCheck'

export type DeviceListState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly devices: readonly ReportedDevice[] }
  | { readonly status: 'failed'; readonly failureMessage: string }

export function useReportedDevices(onSessionEnded: (notice: string) => void) {
  const { deviceReader, leaveDeletedAccount } = useServices()
  const checkSessionEnd = useSessionEndCheck(onSessionEnded)
  const latestRequest = useRef(0)
  const [deviceList, setDeviceList] = useState<DeviceListState>({ status: 'loading' })

  const loadDevices = useCallback(async () => {
    latestRequest.current += 1
    const thisRequest = latestRequest.current
    setDeviceList({ status: 'loading' })
    try {
      const devices = await deviceReader.listDevices()
      if (thisRequest === latestRequest.current) setDeviceList({ status: 'loaded', devices })
    } catch (failure) {
      if (thisRequest !== latestRequest.current) return
      if (readAccountDeletionState(failure) === 'deleted') {
        await leaveDeletedAccount.leaveDeletedAccount()
        return
      }
      const failureMessage = describeDeviceListFailure(failure)
      setDeviceList({ status: 'failed', failureMessage })
      await checkSessionEnd(failureMessage)
    }
  }, [deviceReader, leaveDeletedAccount, checkSessionEnd])

  useEffect(() => {
    void loadDevices()
    return () => {
      latestRequest.current += 1
    }
  }, [loadDevices])

  return { deviceList, reloadDevices: loadDevices }
}
