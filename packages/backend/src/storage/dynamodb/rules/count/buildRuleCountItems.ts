import { userPartitionKey } from '../../keys/partitionKeys'
import { SETTINGS_SORT_KEY } from '../../keys/sortKeys'

function settingsKey(userId: string) {
  return { pk: userPartitionKey(userId), sk: SETTINGS_SORT_KEY }
}

export function buildRuleCountIncrement(tableName: string, userId: string, maxRules: number) {
  return {
    Update: {
      TableName: tableName,
      Key: settingsKey(userId),
      UpdateExpression: 'ADD ruleCount :one',
      ConditionExpression: 'ruleCount < :maxRules',
      ExpressionAttributeValues: { ':one': 1, ':maxRules': maxRules },
    },
  }
}

export function buildRuleCountDecrement(tableName: string, userId: string) {
  return {
    Update: {
      TableName: tableName,
      Key: settingsKey(userId),
      UpdateExpression: 'ADD ruleCount :minusOne',
      ConditionExpression: 'attribute_exists(ruleCount)',
      ExpressionAttributeValues: { ':minusOne': -1 },
    },
  }
}
