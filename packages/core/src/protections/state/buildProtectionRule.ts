import type { NewScheduledRule } from '../../rules/buildScheduledRule'
import type { BrowserProtectionTarget } from '../browserProtections'

export function buildProtectionRule(target: BrowserProtectionTarget): NewScheduledRule {
  return { targetType: 'protection', target, mode: 'always', windows: [] }
}
