export type DeviceProtection = {
  readonly state: 'on' | 'off' | 'unknown'
  readonly title: string
  readonly explanation: string
  readonly nextStep: string | null
}
