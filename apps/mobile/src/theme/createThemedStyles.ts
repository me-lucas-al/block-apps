import { type ColorTokens, darkColors, lightColors } from '@block-apps/design'
import { StyleSheet, useColorScheme } from 'react-native'
import type { TextStyle, ViewStyle } from 'react-native'

type NamedStyles = Readonly<Record<string, ViewStyle | TextStyle>>

export function createThemedStyles<Styles extends NamedStyles>(
  buildStyles: (colors: ColorTokens) => Styles & NamedStyles,
): () => Readonly<Styles> {
  const lightStyles = StyleSheet.create<Styles>(buildStyles(lightColors))
  const darkStyles = StyleSheet.create<Styles>(buildStyles(darkColors))

  return function useThemedStyles() {
    return useColorScheme() === 'dark' ? darkStyles : lightStyles
  }
}
