import type { ReportedDevice } from '@block-apps/api'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DeviceList } from '../DeviceList'

const OPEN_BROWSER: ReportedDevice = {
  deviceId: '7d0f2b1c-1111-4222-8333-94c1aa52e0b7',
  platform: 'extension',
  incognitoAllowed: false,
  adminActive: null,
  lastSeen: new Date().toISOString(),
}

describe('DeviceList', () => {
  it('highlights an unprotected device and tells what to do', () => {
    const markup = renderToStaticMarkup(<DeviceList devices={[OPEN_BROWSER]} />)

    expect(markup).toContain('data-protection="off"')
    expect(markup).toContain('Extensão do navegador')
    expect(markup).toContain('O que fazer:')
    expect(markup).toContain('há menos de 1 minuto')
  })

  it('never shows the whole device id', () => {
    const markup = renderToStaticMarkup(<DeviceList devices={[OPEN_BROWSER]} />)

    expect(markup).toContain('52e0b7')
    expect(markup).not.toContain(OPEN_BROWSER.deviceId)
  })
})
