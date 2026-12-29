import { describePasswordResetFailure } from '@block-apps/api'
import { hideTechnicalText } from './hideTechnicalText'

export const RESET_FAILURE = 'Não foi possível recuperar a senha. Tente de novo.'

export function describeResetFailure(failure: unknown): string {
  return hideTechnicalText(failure, describePasswordResetFailure(failure), RESET_FAILURE)
}
