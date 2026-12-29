import { ApiError } from '../http/client/ApiError'
import { describeApiFailure } from '../http/describeApiFailure'

export const ACCOUNT_DELETION_CONFIRMATION =
  'Suas regras, aparelhos e configurações serão apagados agora, e os bloqueios serão liberados em todos os seus aparelhos. Não dá para desfazer.'

export function describeAccountDeletionFailure(failure: unknown): string {
  if (failure instanceof ApiError && failure.status === 409) {
    return 'Você é o único administrador. Escolha outro administrador antes de excluir a conta.'
  }
  return `Não foi possível excluir a conta: ${describeApiFailure(failure)}`
}
