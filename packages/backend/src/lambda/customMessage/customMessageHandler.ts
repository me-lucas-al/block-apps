import { readRequiredEnvironment } from '../../composition/readRequiredEnvironment'
import { createLazyHandler } from '../createLazyHandler'
import { answerCustomMessageEvent } from './answerCustomMessageEvent'
import type { CustomMessageTriggerEvent } from './CustomMessageTriggerEvent'

export const customMessageHandler = createLazyHandler(() => {
  const logoUrl = `${readRequiredEnvironment('SITE_URL')}/email-mark.png`
  return async (event: CustomMessageTriggerEvent) => answerCustomMessageEvent(event, logoUrl)
})
