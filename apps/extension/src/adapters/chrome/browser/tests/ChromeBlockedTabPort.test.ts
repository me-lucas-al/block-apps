import { afterEach, describe, expect, it, vi } from 'vitest'
import { ChromeBlockedTabPort } from '../ChromeBlockedTabPort'

function stubChromeTabs(blockedTab: { id?: number } | undefined) {
  const calls: string[] = []
  vi.stubGlobal('chrome', {
    tabs: {
      getCurrent: async () => blockedTab,
      create: async () => calls.push('create'),
      remove: async (tabId: number) => calls.push(`remove ${tabId}`),
    },
  })
  return calls
}

describe('ChromeBlockedTabPort', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('opens the new tab before closing the blocked one', async () => {
    const calls = stubChromeTabs({ id: 7 })

    await new ChromeBlockedTabPort().replaceWithNewTab()

    expect(calls).toEqual(['create', 'remove 7'])
  })

  it('still opens a new tab when the current one is unknown', async () => {
    const calls = stubChromeTabs(undefined)

    await new ChromeBlockedTabPort().replaceWithNewTab()

    expect(calls).toEqual(['create'])
  })
})
