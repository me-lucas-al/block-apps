import type { DevicePlatform, DeviceStatus } from '@block-apps/api'
import { describe, expect, it } from 'vitest'
import { summarizeDevices } from '../../summarizeDevices'
import { describeDeviceProtection } from '../describeDeviceProtection'

function buildDevice(
  platform: DevicePlatform,
  incognitoAllowed: boolean | null,
  adminActive: boolean | null,
): DeviceStatus {
  return { deviceId: 'device-1', platform, incognitoAllowed, adminActive }
}

describe('describeDeviceProtection', () => {
  it.each([
    [buildDevice('android', null, true), 'on', 'desinstalação ligada'],
    [buildDevice('android', null, false), 'off', 'desinstalação desligada'],
    [buildDevice('android', null, null), 'unknown', 'não informada'],
    [buildDevice('extension', true, null), 'on', 'Abas anônimas protegidas'],
    [buildDevice('extension', false, null), 'off', 'Abas anônimas desprotegidas'],
    [buildDevice('extension', null, null), 'unknown', 'não informada'],
    [buildDevice('ios', null, true), 'on', 'Tempo de Uso autorizado'],
    [buildDevice('ios', null, false), 'off', 'sem autorização'],
    [buildDevice('ios', null, null), 'unknown', 'não informada'],
  ] as const)('reads %o as %s', (device, state, titlePart) => {
    const protection = describeDeviceProtection(device)

    expect(protection.state).toBe(state)
    expect(protection.title).toContain(titlePart)
    expect(protection.nextStep === null).toBe(state === 'on')
  })

  it('does not promise that Android is blocking, since accessibility is not reported', () => {
    expect(describeDeviceProtection(buildDevice('android', null, true)).explanation).toContain(
      'acessibilidade',
    )
  })
})

describe('summarizeDevices', () => {
  const protectedPhone = buildDevice('android', null, true)
  const openBrowser = buildDevice('extension', false, null)

  it.each([
    [[], 'Nenhum aparelho ligado à conta.'],
    [[protectedPhone], '1 aparelho na conta.'],
    [[protectedPhone, openBrowser], '2 aparelhos na conta, 1 com proteção desligada.'],
  ])('summarizes %o', (devices, summary) => {
    expect(summarizeDevices(devices)).toBe(summary)
  })
})
