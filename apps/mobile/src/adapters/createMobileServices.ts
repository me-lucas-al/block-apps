import {
  CognitoAuthenticator,
  HttpAccountGateway,
  HttpApiClient,
  HttpBlockGroupRepository,
  HttpBlockRuleRepository,
  HttpDeviceRepository,
  HttpPendingRuleChangeRepository,
  HttpProfilePhotoGateway,
  HttpRuleProtectionGateway,
  LocalUserSession,
  RuleProtectionCoordinator,
  RuleProtectionPasswordCarrier,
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

  const ruleProtectionCarrier = new RuleProtectionPasswordCarrier()
  const http = new HttpApiClient({
    baseUrl: config.apiUrl,
    getToken: async () => session.currentIdToken(),
    onUnauthorized: async () => {
      const refreshed = await authenticator.refreshSession()
      return refreshed?.idToken ?? null
    },
    getExtraHeaders: () => ruleProtectionCarrier.readHeaders(),
  })

  return {
    config,
    storage,
    session,
    authenticator,
    http,
    ruleRepository: new HttpBlockRuleRepository(http),
    groupRepository: new HttpBlockGroupRepository(http),
    profilePhoto: new HttpProfilePhotoGateway(http),
    pendingRuleChanges: new HttpPendingRuleChangeRepository(http),
    deviceRepository: new HttpDeviceRepository(http),
    accountGateway: new HttpAccountGateway(http),
    ruleProtection: new RuleProtectionCoordinator(
      new HttpRuleProtectionGateway(http),
      ruleProtectionCarrier,
    ),
    disclosureConsentStore: new SecureDisclosureConsentStore(),
    rulesOwnerStore: new SecureRulesOwnerStore(),
  }
}
