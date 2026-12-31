import type { BlockGroup } from '@block-apps/core'
import type { BlockGroupStore } from '../../../src/groups/contracts/BlockGroupStore'

export class InMemoryBlockGroupStore implements BlockGroupStore {
  private readonly groups = new Map<string, Map<string, BlockGroup>>()

  async listGroupsByUser(userId: string): Promise<BlockGroup[]> {
    const userGroups = this.groups.get(userId)
    return userGroups ? [...userGroups.values()] : []
  }

  async findGroupById(userId: string, groupId: string): Promise<BlockGroup | null> {
    return this.groups.get(userId)?.get(groupId) ?? null
  }

  async saveGroup(userId: string, group: BlockGroup): Promise<void> {
    const userGroups = this.groups.get(userId) ?? new Map<string, BlockGroup>()
    userGroups.set(group.id, group)
    this.groups.set(userId, userGroups)
  }

  async deleteGroup(userId: string, groupId: string): Promise<boolean> {
    return this.groups.get(userId)?.delete(groupId) ?? false
  }
}
