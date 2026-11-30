import { settingsKey } from '../../keys/settingsKey'

export function buildRuleCountInitialization(tableName: string, userId: string, ruleCount: number) {
  return {
    Update: {
      TableName: tableName,
      Key: settingsKey(userId),
      UpdateExpression: 'SET ruleCount = :ruleCount',
      ConditionExpression: 'attribute_not_exists(ruleCount)',
      ExpressionAttributeValues: { ':ruleCount': ruleCount },
    },
  }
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
