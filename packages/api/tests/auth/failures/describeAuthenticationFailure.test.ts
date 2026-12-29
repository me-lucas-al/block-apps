import { describe, expect, it } from 'vitest'
import { describeAuthenticationFailure } from '../../../src/auth/failures/describeAuthenticationFailure'

const FALLBACK = 'Não foi possível entrar.'

function cognitoFailure(code: string, message = 'raw english message'): Error {
  return Object.assign(new Error(message), { code, name: code })
}

describe('describeAuthenticationFailure', () => {
  it.each([
    ['Incorrect username or password.', 'E-mail ou senha incorretos.'],
    ['Password attempts exceeded', 'Muitas tentativas. Espere alguns minutos e tente de novo.'],
    ['User is disabled.', 'Esta conta está desativada.'],
    ['Invalid session for the user.', 'Sua sessão expirou. Entre novamente.'],
  ])('translates the rejected credentials message "%s"', (cognitoMessage, expectedMessage) => {
    const failure = cognitoFailure('NotAuthorizedException', cognitoMessage)
    expect(describeAuthenticationFailure(failure, FALLBACK)).toBe(expectedMessage)
  })

  it('does not reveal that an e-mail has no account', () => {
    expect(describeAuthenticationFailure(cognitoFailure('UserNotFoundException'), FALLBACK)).toBe(
      'E-mail ou senha incorretos.',
    )
  })

  it('translates a wrong code', () => {
    expect(describeAuthenticationFailure(cognitoFailure('CodeMismatchException'), FALLBACK)).toBe(
      'Código incorreto. Confira e tente de novo.',
    )
  })

  it('explains a lost connection', () => {
    expect(describeAuthenticationFailure(new TypeError('Failed to fetch'), FALLBACK)).toBe(
      'Sem conexão. Verifique a internet e tente de novo.',
    )
  })

  it('hides unknown service errors behind the fallback', () => {
    expect(describeAuthenticationFailure(cognitoFailure('InternalErrorException'), FALLBACK)).toBe(FALLBACK)
    expect(describeAuthenticationFailure('boom', FALLBACK)).toBe(FALLBACK)
  })

  it('keeps messages written by the app', () => {
    const failure = new Error('Troca de senha não disponível no momento.')
    expect(describeAuthenticationFailure(failure, FALLBACK)).toBe(failure.message)
  })
})
