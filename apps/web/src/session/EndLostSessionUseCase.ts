import { ApiError, type Authenticator, type UserSession } from '@block-apps/api'
import { readFailureCode } from './readFailureCode'

export const ACCOUNT_DELETED_NOTICE =
  'Esta conta foi excluída, e a sessão foi encerrada neste navegador.'
export const SESSION_EXPIRED_NOTICE =
  'Sua sessão expirou. Entre de novo; suas regras continuam valendo nos aparelhos.'

function isAccountDeletedFailure(failure: ApiError): boolean {
  return failure.status === 410 && readFailureCode(failure) === 'account-deleted'
}

export class EndLostSessionUseCase {
  constructor(
    private readonly authenticator: Pick<Authenticator, 'signOut'>,
    private readonly userSession: Pick<UserSession, 'currentIdToken'>,
  ) {}

  async endLostSession(failure: unknown): Promise<string | null> {
    if (!(failure instanceof ApiError)) return null
    if (isAccountDeletedFailure(failure)) {
      await this.authenticator.signOut().catch(() => undefined)
      return ACCOUNT_DELETED_NOTICE
    }
    if (failure.status !== 401) return null
    return (await this.userSession.currentIdToken()) ? null : SESSION_EXPIRED_NOTICE
  }
}
