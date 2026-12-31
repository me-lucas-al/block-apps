import { DeleteCommand, GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb'
import type {
  RuleProtectionRecord,
  StoredSecurityQuestion,
} from '../../../rule-protection/contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../../../rule-protection/contracts/RuleProtectionStore'
import { userPartitionKey } from '../keys/partitionKeys'
import { RULE_PROTECTION_SORT_KEY } from '../keys/sortKeys'
import type { TableContext } from '../TableContext'

function parseStoredQuestion(entry: unknown): StoredSecurityQuestion | null {
  if (typeof entry !== 'object' || entry === null) return null
  const record = entry as Record<string, unknown>
  if (
    typeof record['question'] !== 'string' ||
    typeof record['answerSalt'] !== 'string' ||
    typeof record['answerHash'] !== 'string'
  ) {
    return null
  }
  return {
    question: record['question'],
    answerSalt: record['answerSalt'],
    answerHash: record['answerHash'],
  }
}

function parseRecord(item: Record<string, unknown> | undefined): RuleProtectionRecord | null {
  if (!item) return null
  if (
    typeof item['passwordSalt'] !== 'string' ||
    typeof item['passwordHash'] !== 'string' ||
    typeof item['updatedAt'] !== 'string' ||
    !Array.isArray(item['questions'])
  ) {
    return null
  }
  const questions = item['questions']
    .map(parseStoredQuestion)
    .filter((entry): entry is StoredSecurityQuestion => entry !== null)
  if (questions.length !== 3) return null
  return {
    passwordSalt: item['passwordSalt'],
    passwordHash: item['passwordHash'],
    questions,
    updatedAt: item['updatedAt'],
  }
}

export class DynamoRuleProtectionStore implements RuleProtectionStore {
  constructor(private readonly context: TableContext) {}

  async read(userId: string): Promise<RuleProtectionRecord | null> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: { pk: userPartitionKey(userId), sk: RULE_PROTECTION_SORT_KEY },
      }),
    )
    return parseRecord(Item as Record<string, unknown> | undefined)
  }

  async save(userId: string, record: RuleProtectionRecord): Promise<void> {
    await this.context.client.send(
      new PutCommand({
        TableName: this.context.tableName,
        Item: {
          pk: userPartitionKey(userId),
          sk: RULE_PROTECTION_SORT_KEY,
          passwordSalt: record.passwordSalt,
          passwordHash: record.passwordHash,
          questions: record.questions,
          updatedAt: record.updatedAt,
        },
      }),
    )
  }

  async remove(userId: string): Promise<void> {
    await this.context.client.send(
      new DeleteCommand({
        TableName: this.context.tableName,
        Key: { pk: userPartitionKey(userId), sk: RULE_PROTECTION_SORT_KEY },
      }),
    )
  }
}
