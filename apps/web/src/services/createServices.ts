import {
  type Authenticator,
  CognitoAuthenticator,
  HttpApiClient,
  HttpRuleProtectionGateway,
  LocalUserSession,
  RuleProtectionCoordinator,
  RuleProtectionPasswordCarrier,
  type UserSession,
} from '@block-apps/api'
import type { AccountConfig } from '../adapters/readAccountConfig'
import { WebPendingGoogleSignInStore } from '../adapters/WebPendingGoogleSignInStore'
import { WebSessionStorage } from '../adapters/WebSessionStorage'
import { CompleteGoogleSignInUseCase } from '../login/google/CompleteGoogleSignInUseCase'
import { StartGoogleSignInUseCase } from '../login/google/StartGoogleSignInUseCase'
import { PATHS } from '../routing/routes'
import { type AccountServices, createAccountServices } from './createAccountServices'
import { createRuleServices, type RuleServices } from './createRuleServices'

export type Services = RuleServices & AccountServices & {
  readonly userSession: UserSession
  readonly authenticator: Required<Authenticator>
  readonly apiClient: HttpApiClient
  readonly ruleProtection: RuleProtectionCoordinator
  readonly googleSignInAvailable: boolean
  readonly startGoogleSignIn: StartGoogleSignInUseCase
  readonly completeGoogleSignIn: CompleteGoogleSignInUseCase
}

export function createServices(config: AccountConfig): Services {
  const storage = new WebSessionStorage()
  const userSession = new LocalUserSession(storage)
  const authenticator = new CognitoAuthenticator(
    {
      userPoolId: config.cognitoUserPoolId,
      clientId: config.cognitoClientId,
      hostedDomain: config.cognitoHostedDomain ?? undefined,
    },
    storage,
    userSession,
  )
  const ruleProtectionCarrier = new RuleProtectionPasswordCarrier()
  const apiClient = new HttpApiClient({
    baseUrl: config.apiUrl,
    getToken: () => userSession.currentIdToken(),
    onUnauthorized: async () => (await authenticator.refreshSession())?.idToken ?? null,
    getExtraHeaders: () => ruleProtectionCarrier.readHeaders(),
  })
  const ruleProtection = new RuleProtectionCoordinator(
    new HttpRuleProtectionGateway(apiClient),
    ruleProtectionCarrier,
  )
  const googleSignIn = {
    authenticator,
    pendingSignInStore: new WebPendingGoogleSignInStore(),
    redirectUri: `${window.location.origin}${PATHS.googleCallback}`,
  }

  return {
    userSession,
    authenticator,
    apiClient,
    ruleProtection,
    ...createRuleServices(apiClient),
    ...createAccountServices(apiClient, authenticator, userSession),
    googleSignInAvailable: config.cognitoHostedDomain !== null,
    startGoogleSignIn: new StartGoogleSignInUseCase({
      ...googleSignIn,
      openAuthorizePage: (authorizeUrl) => window.location.assign(authorizeUrl),
    }),
    completeGoogleSignIn: new CompleteGoogleSignInUseCase(googleSignIn),
  }
}
