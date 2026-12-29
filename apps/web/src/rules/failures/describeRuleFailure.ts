import { ApiError, describeApiFailure } from '@block-apps/api'
import { readFailureCode } from '../../session/readFailureCode'
import { RuleDraftError } from '../drafts/RuleDraftError'

const DUPLICATED_RULE_ERROR = 'rule already exists'
const UNEXPECTED_FAILURE = 'O servidor não respondeu como esperado. Tente de novo em instantes.'

const MESSAGE_BY_STATUS: ReadonlyMap<number, string> = new Map([
  [400, 'O servidor não aceitou esta regra. Confira o que foi digitado e os horários.'],
  [401, 'Sua sessão expirou. Use "Sair" e entre de novo.'],
  [404, 'Esta regra não existe mais. A lista foi atualizada.'],
  [410, 'Esta conta foi excluída.'],
  [429, 'Muitos pedidos seguidos. Espere um pouco e tente de novo.'],
])

function describeConflict(failure: ApiError): string {
  if (readFailureCode(failure) === 'account-deletion-in-progress') {
    return 'A exclusão desta conta está em andamento. Não dá mais para mudar as regras.'
  }
  if (failure.message === DUPLICATED_RULE_ERROR) {
    return 'Já existe uma regra para este bloqueio. Edite a que está na lista.'
  }
  return 'As regras mudaram ao mesmo tempo em outro lugar. A lista foi atualizada; confira e tente de novo.'
}

export function describeRuleFailure(failure: unknown): string {
  if (failure instanceof RuleDraftError) return failure.message
  if (failure instanceof TypeError) {
    return 'Sem conexão com o servidor. Confira sua internet e tente de novo.'
  }
  if (!(failure instanceof ApiError)) return UNEXPECTED_FAILURE
  if (failure.status === 409) return describeConflict(failure)
  if (failure.status === 422) {
    return `${describeApiFailure(failure)} Uma remoção só abre vaga quando passa a valer.`
  }
  return MESSAGE_BY_STATUS.get(failure.status) ?? UNEXPECTED_FAILURE
}
