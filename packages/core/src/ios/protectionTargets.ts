import { BROWSER_PROTECTION_TARGETS } from '../protections/browserProtections'

export const IOS_DENY_APP_REMOVAL_TARGET = 'ios-deny-app-removal'

export const PROTECTION_TARGETS: readonly string[] = [
  IOS_DENY_APP_REMOVAL_TARGET,
  ...BROWSER_PROTECTION_TARGETS,
]

export function isProtectionTarget(target: string): boolean {
  return PROTECTION_TARGETS.includes(target)
}
