export type AuthEmailTexts = {
  readonly subject: string
  readonly heading: string
  readonly introduction: string
  readonly validity: string
  readonly ignoreNote: string
}

const SIGN_UP_EMAIL: AuthEmailTexts = {
  subject: 'Seu código para criar a conta',
  heading: 'Confirme seu <span style="white-space:nowrap">e-mail</span>',
  introduction: 'Digite este código para ativar a conta:',
  validity: 'Ele vale por 24 horas.',
  ignoreNote: 'Não criou uma conta? Ignore este e-mail. Sem o código, ela não é ativada.',
}

const PASSWORD_RESET_EMAIL: AuthEmailTexts = {
  subject: 'Seu código para trocar a senha',
  heading: 'Troque sua senha',
  introduction: 'Digite este código para escolher uma senha nova:',
  validity: 'Ele vale por 1 hora. Suas regras continuam valendo durante a troca.',
  ignoreNote:
    'Não pediu a troca? Sem este código, ninguém escolhe a senha nova. Se a sua parar de funcionar, use “Esqueci a senha”.',
}

export const EMAIL_TEXTS_BY_TRIGGER: ReadonlyMap<string, AuthEmailTexts> = new Map([
  ['CustomMessage_SignUp', SIGN_UP_EMAIL],
  ['CustomMessage_ResendCode', SIGN_UP_EMAIL],
  ['CustomMessage_ForgotPassword', PASSWORD_RESET_EMAIL],
])
