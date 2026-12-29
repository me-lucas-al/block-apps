import { assembleCognitoAdminCollaborators } from '../composition/assembleCognitoAdminCollaborators'
import { createAccountUseCases } from '../composition/createAccountUseCases'
import { createAdminUseCases } from '../composition/createAdminUseCases'
import { createApiUseCases } from '../composition/createApiUseCases'
import { assembleDynamoDohResolverApp } from '../composition/doh/assembleDynamoDohResolverApp'
import { createDynamoStores } from '../composition/createDynamoStores'
import { createAccountApp } from '../http/app/createAccountApp'
import { createAdminApp } from '../http/app/createAdminApp'
import { createApiApp } from '../http/app/createApiApp'
import { DynamoDeletedAccountStore } from '../storage/dynamodb/accounts/DynamoDeletedAccountStore'
import { DynamoCooldownSettingsStore } from '../storage/dynamodb/settings/DynamoCooldownSettingsStore'
import { DynamoCooldownSettingsWriter } from '../storage/dynamodb/settings/DynamoCooldownSettingsWriter'
import type { TableContext } from '../storage/dynamodb/TableContext'
import { DynamoUserDataEraser } from '../storage/dynamodb/users/DynamoUserDataEraser'
import { LOCAL_ADMIN_CLIENT_ID } from './buildLocalBindings'
import { createLocalRouter, type LocalRouterOptions } from './createLocalRouter'
import { seedLocalUsers } from './seedLocalUsers'

export type LocalApiOptions = LocalRouterOptions & {
  readonly maxRulesPerUser: number
  readonly dnsHost?: string
}

export function createLocalRouterFromTable(table: TableContext, options: LocalApiOptions) {
  const collaborators = assembleCognitoAdminCollaborators(seedLocalUsers().asContext(), {
    userDataEraser: new DynamoUserDataEraser(table),
    cooldownSettingsStore: new DynamoCooldownSettingsStore(table),
    cooldownSettingsWriter: new DynamoCooldownSettingsWriter(table),
    deletedAccountStore: new DynamoDeletedAccountStore(table),
  })
  const apiUseCases = createApiUseCases(
    createDynamoStores(table),
    () => new Date(),
    options.maxRulesPerUser,
    { dnsHost: options.dnsHost },
  )
  const adminApp = createAdminApp(
    { adminGroupName: 'admin', adminClientId: LOCAL_ADMIN_CLIENT_ID },
    createAdminUseCases(collaborators),
  )
  const dnsApp = assembleDynamoDohResolverApp(table, process.env)
  const accountApp = createAccountApp(createAccountUseCases(collaborators))
  return createLocalRouter(
    { apiApp: createApiApp(apiUseCases), adminApp, accountApp, dnsApp },
    options,
  )
}
