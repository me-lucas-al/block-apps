import { describe, expect, it } from 'vitest'
import {
  describePasswordChangeFailure,
  PASSWORD_CHANGE_FAILURE,
  UNACCEPTED_PASSWORD_FORMAT,
  WRONG_CURRENT_PASSWORD,
} from '../describePasswordChangeFailure'

describe('describePasswordChangeFailure', () => {
  it.each([
    ['NotAuthorizedException', WRONG_CURRENT_PASSWORD],
    ['InvalidParameterException', UNACCEPTED_PASSWORD_FORMAT],
    ['InvalidPasswordException', 'A senha precisa de 10 caracteres'],
    ['LimitExceededException', 'Muitas tentativas'],
    ['NetworkError', 'Sem conexão'],
    ['InternalErrorException', PASSWORD_CHANGE_FAILURE],
  ])('translates %s', (code, expectedText) => {
    expect(describePasswordChangeFailure({ code, message: 'english text' })).toContain(expectedText)
  })

  it('does not blame the password when the session could not be renewed', () => {
    expect(describePasswordChangeFailure(new Error('Sessão expirada'))).toBe(PASSWORD_CHANGE_FAILURE)
  })
})
