import type { ReportedDevice } from '@block-apps/api'
import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { AccountHomeScreen } from '../AccountHomeScreen'

const BLOCKED_SITE: BlockRule = { id: 'site~a.com', targetType: 'site', target: 'a.com', mode: 'always', windows: [] }
const REMOVAL: PendingRuleChange = {
  id: 'change-1',
  ruleId: 'site~a.com',
  kind: 'delete',
  mode: null,
  windows: null,
  effectiveAt: new Date(Date.now() + 3_600_000).toISOString(),
}

function renderHome(devices: () => Promise<readonly ReportedDevice[]>) {
  const loadRulesOverview = vi.fn(async () => ({
    rules: [BLOCKED_SITE],
    pendingChanges: [REMOVAL],
    loadedAt: new Date(),
  }))
  const services = {
    loadRulesOverview: { loadRulesOverview },
    deviceReader: { listDevices: devices },
    endLostSession: { endLostSession: async () => null },
  } as unknown as Services

  render(
    <ServicesProvider services={services}>
      <AccountHomeScreen onSessionLost={() => undefined} />
    </ServicesProvider>,
  )
}

afterEach(cleanup)

describe('AccountHomeScreen', () => {
  it('asks for the first device and names the pending request', async () => {
    renderHome(async () => [])

    await screen.findByRole('heading', { name: 'Falta instalar o Block Apps em um aparelho.' })

    expect(screen.getByText('Ligue o primeiro aparelho')).toBeTruthy()
    expect(screen.getByText('a.com:')).toBeTruthy()
  })

  it('offers another try when the devices do not load and keeps the focus', async () => {
    const devices = vi.fn(() => Promise.reject(new Error('offline')))
    renderHome(devices)

    fireEvent.click(await screen.findByRole('button', { name: 'Tentar de novo' }))

    expect(document.activeElement?.tagName).toBe('H1')
    expect(devices).toHaveBeenCalledTimes(2)
  })
})
