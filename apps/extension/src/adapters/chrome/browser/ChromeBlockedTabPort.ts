import type { BlockedTabPort } from '../../../ports/browser/BlockedTabPort'

export class ChromeBlockedTabPort implements BlockedTabPort {
  async replaceWithNewTab(): Promise<void> {
    const blockedTab = await chrome.tabs.getCurrent()
    await chrome.tabs.create({})
    if (blockedTab?.id !== undefined) await chrome.tabs.remove(blockedTab.id)
  }
}
