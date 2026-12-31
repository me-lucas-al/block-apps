import type { BlockRule } from '../rules/blockRule'
import type { BlockGroup } from './blockGroup'

export function expandEnabledGroupsToRules(groups: readonly BlockGroup[]): BlockRule[] {
  const rules: BlockRule[] = []
  for (const group of groups) {
    if (!group.enabled) continue
    for (const item of group.items) {
      rules.push({
        id: `group:${group.id}:${item.targetType}:${item.target}`,
        targetType: item.targetType,
        target: item.target,
        mode: 'always',
        windows: [],
      })
    }
  }
  return rules
}
