import { describeAuthFailure } from './describeAuthFailure'

export function describePasswordResetFailure(failure: unknown): string {
  return describeAuthFailure(failure, 'Não foi possível recuperar a senha. Tente de novo.')
}
