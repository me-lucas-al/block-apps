import { PRIVATE_BROWSING_TARGET, isProtectionOn } from '@block-apps/core'
import type { PrivateWindowsPort } from '../../ports/browser/PrivateWindowsPort'
import type { RuleCache } from '../../ports/data/RuleCache'

export type PrivateWindowsCloserDependencies = {
  readonly ruleCache: RuleCache
  readonly privateWindows: PrivateWindowsPort
}

export class PrivateWindowsCloser {
  constructor(private readonly dependencies: PrivateWindowsCloserDependencies) {}

  async closeForbiddenWindows(): Promise<void> {
    const { ruleCache, privateWindows } = this.dependencies
    if (!isProtectionOn(PRIVATE_BROWSING_TARGET, await ruleCache.load())) return

    const privateWindowIds = await privateWindows.listPrivateWindowIds()
    await Promise.allSettled(
      privateWindowIds.map((windowId) => privateWindows.closeWindow(windowId)),
    )
  }
}
