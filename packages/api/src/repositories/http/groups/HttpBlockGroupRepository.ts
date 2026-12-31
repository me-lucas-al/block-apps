import type {
  BlockGroup,
  NewBlockGroupInput,
  UpdateBlockGroupInput,
} from '@block-apps/core'
import type { HttpApiClient } from '../../../http/client/HttpApiClient'
import type { BlockGroupRepository } from '../../contracts/BlockGroupRepository'

export class HttpBlockGroupRepository implements BlockGroupRepository {
  constructor(private readonly client: HttpApiClient) {}

  listGroups(): Promise<BlockGroup[]> {
    return this.client.get<BlockGroup[]>('/groups')
  }

  createGroup(input: NewBlockGroupInput): Promise<BlockGroup> {
    return this.client.post<BlockGroup>('/groups', input)
  }

  updateGroup(groupId: string, input: UpdateBlockGroupInput): Promise<BlockGroup> {
    return this.client.patch<BlockGroup>(`/groups/${encodeURIComponent(groupId)}`, input)
  }

  deleteGroup(groupId: string): Promise<void> {
    return this.client.delete<void>(`/groups/${encodeURIComponent(groupId)}`)
  }
}
