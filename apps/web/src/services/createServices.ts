import {
  type Authenticator,
  CognitoAuthenticator,
  HttpAccountGateway,
  HttpApiClient,
  HttpDeviceRepository,
  LocalUserSession,
  type ReportedDeviceReader,
  type UserSession,
} from '@block-apps/api'
import { DeleteOwnAccountUseCase } from '../account/deletion/DeleteOwnAccountUseCase'
import { LeaveDeletedAccountUseCase } from '../account/deletion/LeaveDeletedAccountUseCase'
import type { AccountConfig } from '../adapters/readAccountConfig'
import { WebPendingGoogleSignInStore } from '../adapters/WebPendingGoogleSignInStore'
import { WebSessionStorage } from '../adapters/WebSessionStorage'
import { CompleteGoogleSignInUseCase } from '../login/google/CompleteGoogleSignInUseCase'
import { StartGoogleSignInUseCase } from '../login/google/StartGoogleSignInUseCase'
import { replacePath } from '../routing/navigation'
import { PATHS } from '../routing/routes'

export type Services = {
  readonly userSession: UserSession
  readonly authenticator: Required<Authenticator>
  readonly apiClient: HttpApiClient
  readonly googleSignInAvailable: boolean
  readonly startGoogleSignIn: StartGoogleSignInUseCase
  readonly completeGoogleSignIn: CompleteGoogleSignInUseCase
  readonly reloadSession: () => Promise<void>
  readonly deviceReader: ReportedDeviceReader
  readonly deleteOwnAccount: DeleteOwnAccountUseCase
  readonly leaveDeletedAccount: LeaveDeletedAccountUseCase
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
  const apiClient = new HttpApiClient({
    baseUrl: config.apiUrl,
    getToken: () => userSession.currentIdToken(),
    onUnauthorized: async () => (await authenticator.refreshSession())?.idToken ?? null,
  })
  const googleSignIn = {
    authenticator,
    pendingSignInStore: new WebPendingGoogleSignInStore(),
    redirectUri: `${window.location.origin}${PATHS.googleCallback}`,
  }

  return {
    userSession,
    authenticator,
    apiClient,
    googleSignInAvailable: config.cognitoHostedDomain !== null,
    startGoogleSignIn: new StartGoogleSignInUseCase({
      ...googleSignIn,
      openAuthorizePage: (authorizeUrl) => window.location.assign(authorizeUrl),
    }),
    completeGoogleSignIn: new CompleteGoogleSignInUseCase(googleSignIn),
    reloadSession: () => userSession.reloadFromStorage(),
    deviceReader: new HttpDeviceRepository(apiClient),
    deleteOwnAccount: new DeleteOwnAccountUseCase(new HttpAccountGateway(apiClient), userSession),
    leaveDeletedAccount: new LeaveDeletedAccountUseCase(authenticator, () =>
      replacePath(PATHS.accountDeleted),
    ),
  }
}
