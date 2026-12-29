export const WRONG_CREDENTIALS_MESSAGE = 'E-mail ou senha incorretos.'

export function describeRejectedCredentials(cognitoMessage: string): string {
  if (/incorrect username or password/i.test(cognitoMessage)) return WRONG_CREDENTIALS_MESSAGE
  if (/attempts exceeded/i.test(cognitoMessage)) {
    return 'Muitas tentativas. Espere alguns minutos e tente de novo.'
  }
  if (/disabled/i.test(cognitoMessage)) return 'Esta conta está desativada.'
  return 'Sua sessão expirou. Entre novamente.'
}
