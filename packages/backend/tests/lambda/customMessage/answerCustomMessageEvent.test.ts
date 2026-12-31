import { describe, expect, it } from 'vitest'
import { answerCustomMessageEvent } from '../../../src/lambda/customMessage/answerCustomMessageEvent'
import type { CustomMessageTriggerEvent } from '../../../src/lambda/customMessage/CustomMessageTriggerEvent'

const LOGO_URL = 'https://site.example/email-mark.png'
const COGNITO_EMAIL_LIMIT = 20_000

function buildEvent(triggerSource: string): CustomMessageTriggerEvent {
  return {
    triggerSource,
    request: { codeParameter: '{####}' },
    response: { smsMessage: null, emailMessage: null, emailSubject: null },
  }
}

describe('answerCustomMessageEvent', () => {
  it.each([
    ['CustomMessage_SignUp', 'Seu código para criar a conta', 'Ele vale por 24 horas.'],
    ['CustomMessage_ResendCode', 'Seu código para criar a conta', 'Ele vale por 24 horas.'],
    ['CustomMessage_ForgotPassword', 'Seu código para trocar a senha', 'Ele vale por 1 hora.'],
  ])('writes the %s e-mail around the code placeholder', (triggerSource, subject, validity) => {
    const { response } = answerCustomMessageEvent(buildEvent(triggerSource), LOGO_URL)

    expect(response.emailSubject).toBe(subject)
    expect(response.emailMessage).toContain('{####}')
    expect(response.emailMessage).toContain(validity)
    expect(response.emailMessage).toContain(`src="${LOGO_URL}"`)
    expect(response.emailMessage?.length).toBeLessThan(COGNITO_EMAIL_LIMIT)
  })

  it.each(['CustomMessage_AdminCreateUser', 'CustomMessage_UpdateUserAttribute', 'constructor'])(
    'leaves the %s message as Cognito writes it',
    (triggerSource) => {
      const { response } = answerCustomMessageEvent(buildEvent(triggerSource), LOGO_URL)

      expect(response).toEqual({ smsMessage: null, emailMessage: null, emailSubject: null })
    },
  )
})
