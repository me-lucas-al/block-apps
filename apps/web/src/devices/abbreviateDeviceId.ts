const VISIBLE_CHARACTERS = 6

export function abbreviateDeviceId(deviceId: string): string {
  return deviceId.slice(-VISIBLE_CHARACTERS)
}
