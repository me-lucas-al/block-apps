import { ApplyAllDueChangesUseCase } from '../cooldown/use-cases/ApplyAllDueChangesUseCase'
import { createApplyDueChangesForUserUseCase } from './createApplyDueChangesForUserUseCase'
import { createDynamoStores } from './createDynamoStores'
import { createTableContext } from './createTableContext'

export function createApplyAllDueChangesUseCase(): ApplyAllDueChangesUseCase {
  const stores = createDynamoStores(createTableContext())
  const clock = () => new Date()
  const applyDueChangesForUser = createApplyDueChangesForUserUseCase(stores, clock)
  return new ApplyAllDueChangesUseCase(stores.pendingChangeStore, applyDueChangesForUser, clock)
}
