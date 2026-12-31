import { EMAIL_TEXTS_BY_TRIGGER } from '../../emails/authEmailTexts'
import { renderCodeEmail } from '../../emails/renderCodeEmail'
import type { CustomMessageTriggerEvent } from './CustomMessageTriggerEvent'

export function answerCustomMessageEvent(
  event: CustomMessageTriggerEvent,
  logoUrl: string,
): CustomMessageTriggerEvent {
  const texts = EMAIL_TEXTS_BY_TRIGGER.get(event.triggerSource)
  if (!texts) return event

  const { codeParameter } = event.request
  event.response.emailSubject = texts.subject
  event.response.emailMessage = renderCodeEmail({ texts, codeParameter, logoUrl })
  return event
}
