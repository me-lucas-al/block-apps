import { type ColorTokens, darkColors, lightColors } from '@block-apps/design'
import { useColorScheme } from 'react-native'

export function useThemeColors(): ColorTokens {
  return useColorScheme() === 'dark' ? darkColors : lightColors
}
