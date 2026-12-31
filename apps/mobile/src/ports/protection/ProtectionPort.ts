export type DisclosureSection = {
  readonly heading: string
  readonly paragraphs: readonly string[]
}

export type ProtectionDisclosure = {
  readonly version: number
  readonly title: string
  readonly introduction: string
  readonly sections: readonly DisclosureSection[]
}

export type ProtectionCheck = {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly active: boolean
  readonly optional?: boolean
  readonly actionLabel: string
  readonly disclosure?: ProtectionDisclosure
  readonly performAction: () => void | Promise<void>
}

export type DisclosedProtectionCheck = ProtectionCheck & {
  readonly disclosure: ProtectionDisclosure
}

export interface ProtectionPort {
  listChecks(): readonly ProtectionCheck[]
  isDeviceProtected(): boolean
  requestAuthorizationOnFirstOpen(): Promise<void>
}
