import { assembleCognitoAdminCollaborators } from '../../../src/composition/assembleCognitoAdminCollaborators'
import { createAccountUseCases } from '../../../src/composition/createAccountUseCases'
import { createAdminUseCases } from '../../../src/composition/createAdminUseCases'
import { createApiUseCases } from '../../../src/composition/createApiUseCases'
import { assembleDohResolverApp } from '../../../src/composition/doh/assembleDohResolverApp'
import { createAccountApp } from '../../../src/http/app/createAccountApp'
import { createAdminApp } from '../../../src/http/app/createAdminApp'
import { createApiApp } from '../../../src/http/app/createApiApp'
import { buildLocalBindings, LOCAL_ADMIN_CLIENT_ID } from '../../../src/local/buildLocalBindings'
import { createLocalRouter } from '../../../src/local/createLocalRouter'
import { seedLocalUsers } from '../../../src/local/seedLocalUsers'
import { DEFAULT_MAX_RULES_PER_USER } from '../../../src/rules/quota/readMaxRulesPerUser'
import { InMemoryUserSettings } from '../admin/InMemoryUserSettings'
import { buildInMemoryApiStores } from '../backends/buildInMemoryApiStores'

function buildLocalTestRouter() {
  const settings = new InMemoryUserSettings()
  const { stores, ruleDatabase } = buildInMemoryApiStores()
  const apiUseCases = createApiUseCases(
    stores,
    () => new Date(),
    DEFAULT_MAX_RULES_PER_USER,
  )
  const adminCollaborators = assembleCognitoAdminCollaborators(seedLocalUsers().asContext(), {
    userDataEraser: settings,
    cooldownSettingsStore: settings,
    cooldownSettingsWriter: settings,
    deletedAccountStore: stores.deletedAccountStore,
  })
  const adminApp = createAdminApp(
    { adminGroupName: 'admin', adminClientId: LOCAL_ADMIN_CLIENT_ID },
    createAdminUseCases(adminCollaborators),
  )
  const dnsApp = assembleDohResolverApp(
    stores.dnsSettingsStore,
    stores.dnsTokenLookup,
    ruleDatabase,
    { forwardQuery: async (wireQuery) => wireQuery },
    () => new Date(),
  )
  const options = { allowedOrigins: ['http://painel.local'], allowedHosts: [] }
  const accountApp = createAccountApp(createAccountUseCases(adminCollaborators))
  return createLocalRouter(
    { apiApp: createApiApp(apiUseCases), adminApp, accountApp, dnsApp },
    options,
  )
}

export function requestWithDevToken(
  path: string,
  token: string | null,
  init: RequestInit = {},
  extraHeaders: Record<string, string> = {},
  baseUrl = 'http://localhost',
) {
  const authorization = token ? `Bearer ${token}` : null
  const headers = {
    'content-type': 'application/json',
    ...(authorization && { authorization }),
    ...extraHeaders,
  }
  return buildLocalTestRouter().request(
    `${baseUrl}${path}`,
    { ...init, headers },
    buildLocalBindings(authorization),
  )
}
