import { GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import type { RuleCountStore } from '../../../../rules/contracts/RuleCountStore'
import { isConditionalCheckFailure } from '../../conditions/isConditionalCheckFailure'
import { userPartitionKey } from '../../keys/partitionKeys'
import { SETTINGS_SORT_KEY } from '../../keys/sortKeys'
import type { TableContext } from '../../TableContext'

export class DynamoRuleCountStore implements RuleCountStore {
  constructor(private readonly context: TableContext) {}

  async readRuleCount(userId: string): Promise<number | null> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: { pk: userPartitionKey(userId), sk: SETTINGS_SORT_KEY },
        ConsistentRead: true,
      }),
    )
    const storedRuleCount = Item?.['ruleCount']
    return typeof storedRuleCount === 'number' ? storedRuleCount : null
  }

  async initializeRuleCount(userId: string, ruleCount: number): Promise<void> {
    try {
      await this.context.client.send(
        new UpdateCommand({
          TableName: this.context.tableName,
          Key: { pk: userPartitionKey(userId), sk: SETTINGS_SORT_KEY },
          UpdateExpression: 'SET ruleCount = :ruleCount',
          ConditionExpression: 'attribute_not_exists(ruleCount)',
          ExpressionAttributeValues: { ':ruleCount': ruleCount },
        }),
      )
    } catch (error: unknown) {
      if (!isConditionalCheckFailure(error)) throw error
    }
  }
}
