import type { BlockGroup } from '@block-apps/core'

export interface BlockGroupStore {
  listGroupsByUser(userId: string): Promise<BlockGroup[]>
  findGroupById(userId: string, groupId: string): Promise<BlockGroup | null>
  saveGroup(userId: string, group: BlockGroup): Promise<void>
  deleteGroup(userId: string, groupId: string): Promise<boolean>
}
