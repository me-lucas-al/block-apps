import type { BlockRule } from '../../rules/blockRule'
import type { BrowserProtectionTarget } from '../browserProtections'
import { findProtectionRule } from './findProtectionRule'

export function isProtectionOn(
  target: BrowserProtectionTarget,
  rules: readonly BlockRule[],
): boolean {
  return findProtectionRule(target, rules) !== undefined
}
