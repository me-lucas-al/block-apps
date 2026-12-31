import {
  CognitoAuthenticator,
  HttpAccountGateway,
  HttpApiClient,
  HttpBlockRuleRepository,
  HttpDeviceRepository,
  HttpPendingRuleChangeRepository,
  HttpRuleProtectionGateway,
  LocalUserSession,
  RuleProtectionCoordinator,
  RuleProtectionPasswordCarrier,
} from '@block-apps/api'
import { ChromeSessionStorage } from './chrome/storage/ChromeSessionStorage'
import { readExtensionConfig } from './readExtensionConfig'

export function createExtensionServices() {
  const config = readExtensionConfig()
  const storage = new ChromeSessionStorage()
  const session = new LocalUserSession(storage)

  const authenticator = new CognitoAuthenticator(
    {
      userPoolId: config.cognitoUserPoolId,
      clientId: config.cognitoClientId,
      hostedDomain: config.cognitoHostedDomain,
    },
    storage,
    session,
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
    storage,
    session,
    authenticator,
    http,
    ruleRepository: new HttpBlockRuleRepository(http),
    pendingRuleChanges: new HttpPendingRuleChangeRepository(http),
    deviceRepository: new HttpDeviceRepository(http),
    accountGateway: new HttpAccountGateway(http),
    ruleProtection: new RuleProtectionCoordinator(
      new HttpRuleProtectionGateway(http),
      ruleProtectionCarrier,
    ),
  }
}
