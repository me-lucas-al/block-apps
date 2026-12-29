import { GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb'
import type { DeletedAccountStore } from '../../../accounts/contracts/DeletedAccountStore'
import { deletedAccountKey } from '../keys/deletedAccountKey'
import type { TableContext } from '../TableContext'

export class DynamoDeletedAccountStore implements DeletedAccountStore {
  constructor(private readonly context: TableContext) {}

  async markAccountAsDeleted(userId: string, deletedAt: string): Promise<void> {
    await this.context.client.send(
      new PutCommand({
        TableName: this.context.tableName,
        Item: { ...deletedAccountKey(userId), deletedAt },
      }),
    )
  }

  async isAccountDeleted(userId: string): Promise<boolean> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: deletedAccountKey(userId),
        ConsistentRead: true,
      }),
    )
    return Item !== undefined
  }
}
