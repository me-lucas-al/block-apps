export type CustomMessageTriggerEvent = {
  triggerSource: string
  request: {
    codeParameter: string
  }
  response: {
    smsMessage?: string | null
    emailMessage?: string | null
    emailSubject?: string | null
  }
}
