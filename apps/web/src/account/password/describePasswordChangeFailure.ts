import { readCognitoErrorName } from '@block-apps/api'
import { describeAuthFailure } from '../../login/failures/describeAuthFailure'

export const WRONG_CURRENT_PASSWORD =
  'A senha atual está incorreta. Se você errou várias vezes, espere alguns minutos.'
export const UNACCEPTED_PASSWORD_FORMAT =
  'Confira a senha atual e a nova. Elas não podem começar nem terminar com espaço.'
export const PASSWORD_CHANGE_FAILURE =
  'Não foi possível trocar a senha. Confira sua internet e tente de novo. Se continuar, saia e entre outra vez.'

export function describePasswordChangeFailure(failure: unknown): string {
  const errorName = readCognitoErrorName(failure)
  if (errorName === 'NotAuthorizedException') return WRONG_CURRENT_PASSWORD
  if (errorName === 'InvalidParameterException') return UNACCEPTED_PASSWORD_FORMAT
  return describeAuthFailure(failure, PASSWORD_CHANGE_FAILURE)
}
