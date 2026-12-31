import type { BlockGroup } from '@block-apps/core'
import type { BlockGroupStore } from '../contracts/BlockGroupStore'

export class ListBlockGroupsUseCase {
  constructor(private readonly store: BlockGroupStore) {}

  listBlockGroups(userId: string): Promise<BlockGroup[]> {
    return this.store.listGroupsByUser(userId)
  }
}
