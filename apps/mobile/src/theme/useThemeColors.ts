import { useColorScheme } from 'react-native'
import { type AppThemeColors, darkAppColors, lightAppColors } from './appPalette'

export function useThemeColors(): AppThemeColors {
  return useColorScheme() === 'dark' ? darkAppColors : lightAppColors
}
