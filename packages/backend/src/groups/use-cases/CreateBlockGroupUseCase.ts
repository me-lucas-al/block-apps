import { randomUUID } from 'node:crypto'
import {
  validateBlockGroup,
  type BlockGroup,
  type NewBlockGroupInput,
} from '@block-apps/core'
import { ValidationError } from '../../domain/errors/ValidationError'
import type { Clock } from '../../domain/time/Clock'
import type { BlockGroupStore } from '../contracts/BlockGroupStore'

const MAX_GROUPS_PER_USER = 25

export class CreateBlockGroupUseCase {
  constructor(
    private readonly store: BlockGroupStore,
    private readonly clock: Clock,
  ) {}

  async createBlockGroup(userId: string, input: NewBlockGroupInput): Promise<BlockGroup> {
    const validated = validateBlockGroup(input.name, input.items)
    if (!validated.ok) throw new ValidationError(validated.reason)

    const existing = await this.store.listGroupsByUser(userId)
    if (existing.length >= MAX_GROUPS_PER_USER) {
      throw new ValidationError('group limit reached')
    }

    const group: BlockGroup = {
      id: randomUUID(),
      name: validated.name,
      enabled: input.enabled ?? true,
      items: validated.items,
      updatedAt: this.clock().toISOString(),
    }
    await this.store.saveGroup(userId, group)
    return group
  }
}
