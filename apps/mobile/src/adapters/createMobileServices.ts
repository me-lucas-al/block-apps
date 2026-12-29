import {
  CognitoAuthenticator,
  HttpAccountGateway,
  HttpApiClient,
  HttpBlockRuleRepository,
  HttpDeviceRepository,
  HttpPendingRuleChangeRepository,
  LocalUserSession,
} from '@block-apps/api'
import { ExpoPkceCrypto } from './auth/ExpoPkceCrypto'
import { readMobileConfig } from './readMobileConfig'
import { SecureDisclosureConsentStore } from './secure-store/SecureDisclosureConsentStore'
import { SecureRulesOwnerStore } from './secure-store/SecureRulesOwnerStore'
import { SecureSessionStorage } from './secure-store/SecureSessionStorage'

export function createMobileServices() {
  const config = readMobileConfig()
  const storage = new SecureSessionStorage()
  const session = new LocalUserSession(storage)

  const authenticator = new CognitoAuthenticator(
    {
      userPoolId: config.cognitoUserPoolId,
      clientId: config.cognitoClientId,
      hostedDomain: config.cognitoHostedDomain,
    },
    storage,
    session,
    new ExpoPkceCrypto(),
  )

  const http = new HttpApiClient({
    baseUrl: config.apiUrl,
    getToken: async () => session.currentIdToken(),
    onUnauthorized: async () => {
      const refreshed = await authenticator.refreshSession()
      return refreshed?.idToken ?? null
    },
  })

  return {
    config,
    storage,
    session,
    authenticator,
    http,
    ruleRepository: new HttpBlockRuleRepository(http),
    pendingRuleChanges: new HttpPendingRuleChangeRepository(http),
    deviceRepository: new HttpDeviceRepository(http),
    accountGateway: new HttpAccountGateway(http),
    disclosureConsentStore: new SecureDisclosureConsentStore(),
    rulesOwnerStore: new SecureRulesOwnerStore(),
  }
}
