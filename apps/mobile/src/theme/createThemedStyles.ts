import { StyleSheet, useColorScheme } from 'react-native'
import type { TextStyle, ViewStyle } from 'react-native'
import { type AppThemeColors, darkAppColors, lightAppColors } from './appPalette'

type NamedStyles = Readonly<Record<string, ViewStyle | TextStyle>>

export function createThemedStyles<Styles extends NamedStyles>(
  buildStyles: (colors: AppThemeColors) => Styles & NamedStyles,
): () => Readonly<Styles> {
  const lightStyles = StyleSheet.create<Styles>(buildStyles(lightAppColors))
  const darkStyles = StyleSheet.create<Styles>(buildStyles(darkAppColors))

  return function useThemedStyles() {
    return useColorScheme() === 'dark' ? darkStyles : lightStyles
  }
}
