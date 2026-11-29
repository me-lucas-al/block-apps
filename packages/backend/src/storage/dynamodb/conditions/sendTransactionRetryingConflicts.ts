import { TransactWriteCommand, type TransactWriteCommandInput } from '@aws-sdk/lib-dynamodb'
import { ConflictError } from '../../../domain/errors/ConflictError'
import type { TableContext } from '../TableContext'
import { isTransactionConflict } from './isTransactionConflict'

const MAX_ATTEMPTS = 8
const RETRY_DELAY_STEP_MS = 20

function waitBeforeRetry(failedAttempts: number): Promise<void> {
  const delayMs = Math.random() * RETRY_DELAY_STEP_MS * failedAttempts
  return new Promise((resolve) => setTimeout(resolve, delayMs))
}

export async function sendTransactionRetryingConflicts(
  context: TableContext,
  transactItems: TransactWriteCommandInput['TransactItems'],
): Promise<void> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      await context.client.send(new TransactWriteCommand({ TransactItems: transactItems }))
      return
    } catch (error: unknown) {
      if (!isTransactionConflict(error)) throw error
      await waitBeforeRetry(attempt)
    }
  }
  throw new ConflictError('another change is in progress; try again')
}
