import type { Hono } from 'hono'
import { assembleCognitoAdminCollaborators } from '../../../src/composition/assembleCognitoAdminCollaborators'
import { createAccountUseCases } from '../../../src/composition/createAccountUseCases'
import { createAdminUseCases } from '../../../src/composition/createAdminUseCases'
import type { ApiEnv } from '../../../src/http/app/ApiEnv'
import { createAccountApp } from '../../../src/http/app/createAccountApp'
import { createAdminApp } from '../../../src/http/app/createAdminApp'
import { FakeCognito } from '../../../src/local/cognito/FakeCognito'
import { ADMIN_CLIENT_ID } from '../buildLambdaBindings'
import { InMemoryDeletedAccounts } from '../memory/InMemoryDeletedAccounts'
import { InMemoryUserSettings } from './InMemoryUserSettings'
import { ADMIN_ONE, ADMIN_TWO, FEDERATED_ADMIN, PENDING_USER, USER_ONE } from './userIds'

export type AdminBackend = {
  readonly app: Hono<ApiEnv>
  readonly accountApp: Hono<ApiEnv>
  readonly deletedAccounts: InMemoryDeletedAccounts
  readonly cognito: FakeCognito
  readonly settings: InMemoryUserSettings
}

function seedUsers(cognito: FakeCognito): void {
  cognito.addUser({ sub: ADMIN_ONE, email: 'admin1@example.com', groups: new Set(['admin']) })
  cognito.addUser({ sub: ADMIN_TWO, email: 'admin2@example.com', groups: new Set(['admin']) })
  cognito.addUser({ sub: USER_ONE, email: 'user1@example.com', name: 'Ana', groups: new Set(['user']) })
  cognito.addUser({
    sub: FEDERATED_ADMIN,
    username: 'Google_104',
    email: 'google@example.com',
    status: 'EXTERNAL_PROVIDER',
    groups: new Set(['admin']),
  })
  cognito.addUser({
    sub: PENDING_USER,
    email: 'pending@example.com',
    status: 'FORCE_CHANGE_PASSWORD',
    groups: new Set(['user']),
  })
}

export function buildAdminBackend(options?: { requireMfa?: boolean }): AdminBackend {
  const cognito = new FakeCognito()
  seedUsers(cognito)
  const settings = new InMemoryUserSettings()
  const deletedAccounts = new InMemoryDeletedAccounts()
  const collaborators = assembleCognitoAdminCollaborators(cognito.asContext(), {
    userDataEraser: settings,
    cooldownSettingsStore: settings,
    cooldownSettingsWriter: settings,
    deletedAccountStore: deletedAccounts,
  })
  const app = createAdminApp(
    { adminGroupName: 'admin', adminClientId: ADMIN_CLIENT_ID },
    createAdminUseCases(collaborators, options),
  )
  const accountApp = createAccountApp(createAccountUseCases(collaborators))
  return { app, accountApp, deletedAccounts, cognito, settings }
}
