export const ADULT_CONTENT_TARGET = 'adult-content'
export const PRIVATE_BROWSING_TARGET = 'private-browsing'

export type BrowserProtectionTarget = typeof ADULT_CONTENT_TARGET | typeof PRIVATE_BROWSING_TARGET

export const BROWSER_PROTECTION_TARGETS: readonly BrowserProtectionTarget[] = [
  ADULT_CONTENT_TARGET,
  PRIVATE_BROWSING_TARGET,
]

export function isBrowserProtectionTarget(target: string): target is BrowserProtectionTarget {
  return BROWSER_PROTECTION_TARGETS.some((knownTarget) => knownTarget === target)
}
