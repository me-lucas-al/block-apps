import { NotFoundError } from '../../domain/errors/NotFoundError'
import type { BlockGroupStore } from '../contracts/BlockGroupStore'

export class DeleteBlockGroupUseCase {
  constructor(private readonly store: BlockGroupStore) {}

  async deleteBlockGroup(userId: string, groupId: string): Promise<void> {
    const deleted = await this.store.deleteGroup(userId, groupId)
    if (!deleted) throw new NotFoundError('block group not found')
  }
}
