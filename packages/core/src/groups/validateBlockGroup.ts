import type { BlockGroupItem } from './blockGroup'
import { deduplicateGroupItems, normalizeGroupItem } from './normalizeGroupItem'

export const MAX_GROUP_NAME_LENGTH = 60
export const MAX_ITEMS_PER_GROUP = 50

export type GroupValidationResult =
  | { readonly ok: true; readonly name: string; readonly items: readonly BlockGroupItem[] }
  | { readonly ok: false; readonly reason: 'invalid_name' | 'too_many_items' | 'invalid_item' }

export function validateGroupName(rawName: string): string | null {
  const trimmed = rawName.trim()
  if (trimmed.length === 0 || trimmed.length > MAX_GROUP_NAME_LENGTH) return null
  return trimmed
}

export function validateGroupItems(
  rawItems: readonly BlockGroupItem[],
): { readonly ok: true; readonly items: readonly BlockGroupItem[] } | { readonly ok: false; readonly reason: 'too_many_items' | 'invalid_item' } {
  const normalized: BlockGroupItem[] = []
  for (const item of rawItems) {
    const clean = normalizeGroupItem(item)
    if (!clean) return { ok: false, reason: 'invalid_item' }
    normalized.push(clean)
  }
  const unique = deduplicateGroupItems(normalized)
  if (unique.length > MAX_ITEMS_PER_GROUP) return { ok: false, reason: 'too_many_items' }
  return { ok: true, items: unique }
}

export function validateBlockGroup(
  rawName: string,
  rawItems: readonly BlockGroupItem[],
): GroupValidationResult {
  const name = validateGroupName(rawName)
  if (!name) return { ok: false, reason: 'invalid_name' }
  const itemsResult = validateGroupItems(rawItems)
  if (!itemsResult.ok) return itemsResult
  return { ok: true, name, items: itemsResult.items }
}
