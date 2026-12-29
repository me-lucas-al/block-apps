import { type BlockRule, PRIVATE_BROWSING_TARGET, buildProtectionRule } from '@block-apps/core'
import { describe, expect, it, vi } from 'vitest'
import { PrivateWindowsCloser } from '../PrivateWindowsCloser'

const privateRule: BlockRule = { id: 'private', ...buildProtectionRule(PRIVATE_BROWSING_TARGET) }

async function closeWindowsWith(rules: BlockRule[], closeWindow = vi.fn(async (_id: number) => {})) {
  const closer = new PrivateWindowsCloser({
    ruleCache: { load: async () => rules, save: async () => {} },
    privateWindows: { listPrivateWindowIds: async () => [4, 9], closeWindow },
  })
  await closer.closeForbiddenWindows()
  return closeWindow.mock.calls.map(([windowId]) => windowId)
}

describe('PrivateWindowsCloser', () => {
  it('closes every private window while the protection is on', async () => {
    expect(await closeWindowsWith([privateRule])).toEqual([4, 9])
  })

  it('leaves private windows open while the protection is off', async () => {
    expect(await closeWindowsWith([])).toEqual([])
  })

  it('keeps closing the others when one window is already gone', async () => {
    const closeWindow = vi.fn(async (windowId: number) => {
      if (windowId === 4) throw new Error('No window with id: 4')
    })
    expect(await closeWindowsWith([privateRule], closeWindow)).toEqual([4, 9])
  })
})
