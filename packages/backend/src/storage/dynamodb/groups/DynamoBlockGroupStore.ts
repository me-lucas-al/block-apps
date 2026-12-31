import { DeleteCommand, GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb'
import type { BlockGroup } from '@block-apps/core'
import type { BlockGroupStore } from '../../../groups/contracts/BlockGroupStore'
import { userPartitionKey } from '../keys/partitionKeys'
import { GROUP_SORT_PREFIX, groupSortKey } from '../keys/sortKeys'
import { queryAllPages } from '../queryAllPages'
import type { TableContext } from '../TableContext'
import { toBlockGroup } from './toBlockGroup'

export class DynamoBlockGroupStore implements BlockGroupStore {
  constructor(private readonly context: TableContext) {}

  async listGroupsByUser(userId: string): Promise<BlockGroup[]> {
    const stored = await queryAllPages(this.context, {
      KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)',
      ExpressionAttributeValues: { ':pk': userPartitionKey(userId), ':prefix': GROUP_SORT_PREFIX },
    })
    return stored.map(toBlockGroup)
  }

  async findGroupById(userId: string, groupId: string): Promise<BlockGroup | null> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: { pk: userPartitionKey(userId), sk: groupSortKey(groupId) },
      }),
    )
    return Item ? toBlockGroup(Item) : null
  }

  async saveGroup(userId: string, group: BlockGroup): Promise<void> {
    await this.context.client.send(
      new PutCommand({
        TableName: this.context.tableName,
        Item: {
          pk: userPartitionKey(userId),
          sk: groupSortKey(group.id),
          ...group,
        },
      }),
    )
  }

  async deleteGroup(userId: string, groupId: string): Promise<boolean> {
    const { Attributes } = await this.context.client.send(
      new DeleteCommand({
        TableName: this.context.tableName,
        Key: { pk: userPartitionKey(userId), sk: groupSortKey(groupId) },
        ReturnValues: 'ALL_OLD',
      }),
    )
    return Boolean(Attributes)
  }
}
