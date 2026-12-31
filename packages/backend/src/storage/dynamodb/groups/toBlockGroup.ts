import { isGroupItemTargetType, type BlockGroup, type BlockGroupItem } from '@block-apps/core'

function toBlockGroupItem(raw: unknown): BlockGroupItem | null {
  if (!raw || typeof raw !== 'object') return null
  const candidate = raw as Record<string, unknown>
  if (!isGroupItemTargetType(candidate.targetType) || typeof candidate.target !== 'string') {
    return null
  }
  return { targetType: candidate.targetType, target: candidate.target }
}

export function toBlockGroup(item: Record<string, unknown>): BlockGroup {
  const rawItems = Array.isArray(item.items) ? item.items : []
  const items = rawItems.map(toBlockGroupItem).filter((entry): entry is BlockGroupItem => entry !== null)
  return {
    id: String(item.id ?? ''),
    name: String(item.name ?? ''),
    enabled: Boolean(item.enabled),
    items,
    updatedAt: String(item.updatedAt ?? ''),
  }
}
