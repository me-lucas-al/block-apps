import type {
  BlockGroup,
  NewBlockGroupInput,
  UpdateBlockGroupInput,
} from '@block-apps/core'

export interface BlockGroupRepository {
  listGroups(): Promise<BlockGroup[]>
  createGroup(input: NewBlockGroupInput): Promise<BlockGroup>
  updateGroup(groupId: string, input: UpdateBlockGroupInput): Promise<BlockGroup>
  deleteGroup(groupId: string): Promise<void>
}
