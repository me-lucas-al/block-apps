import {
  isGroupItemTargetType,
  type BlockGroupItem,
  type NewBlockGroupInput,
  type UpdateBlockGroupInput,
} from '@block-apps/core'
import { ValidationError } from '../../../domain/errors/ValidationError'

function parseItems(rawItems: unknown): BlockGroupItem[] {
  if (!Array.isArray(rawItems)) throw new ValidationError('items must be an array')
  const parsed: BlockGroupItem[] = []
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') throw new ValidationError('invalid item')
    const item = entry as Record<string, unknown>
    if (!isGroupItemTargetType(item.targetType) || typeof item.target !== 'string') {
      throw new ValidationError('invalid item')
    }
    parsed.push({ targetType: item.targetType, target: item.target })
  }
  return parsed
}

export function parseNewBlockGroupBody(body: Record<string, unknown>): NewBlockGroupInput {
  if (typeof body.name !== 'string') throw new ValidationError('name is required')
  if (body.enabled !== undefined && typeof body.enabled !== 'boolean') {
    throw new ValidationError('enabled must be a boolean')
  }
  const items = body.items === undefined ? [] : parseItems(body.items)
  return { name: body.name, enabled: body.enabled, items }
}

export function parseUpdateBlockGroupBody(body: Record<string, unknown>): UpdateBlockGroupInput {
  if (body.name !== undefined && typeof body.name !== 'string') {
    throw new ValidationError('name must be a string')
  }
  if (body.enabled !== undefined && typeof body.enabled !== 'boolean') {
    throw new ValidationError('enabled must be a boolean')
  }
  const items = body.items === undefined ? undefined : parseItems(body.items)
  return { name: body.name, enabled: body.enabled, items }
}
