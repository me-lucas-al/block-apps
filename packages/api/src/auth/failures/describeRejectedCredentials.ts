export const WRONG_CREDENTIALS_MESSAGE = 'E-mail ou senha incorretos.'

type RejectionExplanation = { readonly pattern: RegExp; readonly explanation: string }

const REJECTION_EXPLANATIONS: readonly RejectionExplanation[] = [
  {
    pattern: /attempts exceeded/i,
    explanation: 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  },
  {
    pattern: /temporary password/i,
    explanation: 'A senha temporária venceu. Peça a um administrador para enviar outra.',
  },
  { pattern: /disabled/i, explanation: 'Esta conta está desativada.' },
  { pattern: /session|token/i, explanation: 'Sua sessão expirou. Entre novamente.' },
]

export function describeRejectedCredentials(
  cognitoMessage: string,
  wrongCredentialsMessage: string,
): string | undefined {
  if (/incorrect username or password/i.test(cognitoMessage)) return wrongCredentialsMessage
  return REJECTION_EXPLANATIONS.find(({ pattern }) => pattern.test(cognitoMessage))?.explanation
}
