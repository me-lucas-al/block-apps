import { normalizeKeywordTarget } from '../keywords/matching/normalizeKeywordTarget'
import { normalizeSiteTarget } from '../sites/normalizeSiteTarget'
import type { BlockGroupItem, GroupItemTargetType } from './blockGroup'

const MAX_APP_TARGET_LENGTH = 200

function normalizeTargetByType(targetType: GroupItemTargetType, rawTarget: string): string | null {
  if (targetType === 'site') return normalizeSiteTarget(rawTarget)
  if (targetType === 'keyword') return normalizeKeywordTarget(rawTarget)
  const trimmed = rawTarget.trim()
  if (trimmed.length === 0 || trimmed.length > MAX_APP_TARGET_LENGTH) return null
  return trimmed
}

export function normalizeGroupItem(item: BlockGroupItem): BlockGroupItem | null {
  const normalizedTarget = normalizeTargetByType(item.targetType, item.target)
  if (!normalizedTarget) return null
  return { targetType: item.targetType, target: normalizedTarget }
}

export function deduplicateGroupItems(items: readonly BlockGroupItem[]): BlockGroupItem[] {
  const seen = new Set<string>()
  const unique: BlockGroupItem[] = []
  for (const item of items) {
    const key = `${item.targetType}:${item.target}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(item)
  }
  return unique
}
