import { TransactionCanceledException } from '@aws-sdk/client-dynamodb'
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb'
import type { TableContext } from '../../../src/storage/dynamodb/TableContext'

export function buildCancellation(...reasonCodes: string[]): TransactionCanceledException {
  return new TransactionCanceledException({
    message: 'transaction canceled',
    $metadata: {},
    CancellationReasons: reasonCodes.map((code) => ({ Code: code })),
  })
}

export function buildCancelingContext(outcomes: (Error | null)[]): {
  readonly context: TableContext
  readonly sentCommandCount: () => number
} {
  let sentCommands = 0
  const client = {
    send: async () => {
      const outcome = outcomes[Math.min(sentCommands, outcomes.length - 1)]
      sentCommands += 1
      if (outcome) throw outcome
      return {}
    },
  }
  return {
    context: { client: client as unknown as DynamoDBDocumentClient, tableName: 'test-table' },
    sentCommandCount: () => sentCommands,
  }
}
