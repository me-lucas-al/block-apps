import {
  validateGroupItems,
  validateGroupName,
  type BlockGroup,
  type UpdateBlockGroupInput,
} from '@block-apps/core'
import { NotFoundError } from '../../domain/errors/NotFoundError'
import { ValidationError } from '../../domain/errors/ValidationError'
import type { Clock } from '../../domain/time/Clock'
import type { BlockGroupStore } from '../contracts/BlockGroupStore'

export class UpdateBlockGroupUseCase {
  constructor(
    private readonly store: BlockGroupStore,
    private readonly clock: Clock,
  ) {}

  async updateBlockGroup(
    userId: string,
    groupId: string,
    input: UpdateBlockGroupInput,
  ): Promise<BlockGroup> {
    const current = await this.store.findGroupById(userId, groupId)
    if (!current) throw new NotFoundError('block group not found')

    const name = input.name !== undefined ? validateGroupName(input.name) : current.name
    if (!name) throw new ValidationError('invalid_name')

    let items = current.items
    if (input.items !== undefined) {
      const itemsResult = validateGroupItems(input.items)
      if (!itemsResult.ok) throw new ValidationError(itemsResult.reason)
      items = itemsResult.items
    }

    const updated: BlockGroup = {
      id: current.id,
      name,
      enabled: input.enabled ?? current.enabled,
      items,
      updatedAt: this.clock().toISOString(),
    }
    await this.store.saveGroup(userId, updated)
    return updated
  }
}
