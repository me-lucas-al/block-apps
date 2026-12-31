import type { DevicePlatform } from '@block-apps/api'

export const PLATFORM_NAMES: Readonly<Record<DevicePlatform, string>> = {
  android: 'Android',
  extension: 'Extensão do navegador',
  ios: 'iPhone',
}
