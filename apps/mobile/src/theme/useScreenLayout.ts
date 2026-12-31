import { spacing } from '@block-apps/design'
import { useWindowDimensions } from 'react-native'
import type { ViewStyle } from 'react-native'

const COMPACT_BREAKPOINT = 360
const WIDE_BREAKPOINT = 600
const MAX_CONTENT_WIDTH = 520

export type ScreenLayout = {
  readonly horizontalPadding: number
  readonly maxContentWidth: number
  readonly containerStyle: ViewStyle
}

export function resolveScreenPadding(screenWidth: number): number {
  if (screenWidth < COMPACT_BREAKPOINT) return spacing.lg + spacing.xs
  if (screenWidth >= WIDE_BREAKPOINT) return spacing.xxl
  return spacing.xl
}

export function useScreenLayout(): ScreenLayout {
  const { width } = useWindowDimensions()
  const horizontalPadding = resolveScreenPadding(width)

  return {
    horizontalPadding,
    maxContentWidth: MAX_CONTENT_WIDTH,
    containerStyle: {
      width: '100%',
      maxWidth: MAX_CONTENT_WIDTH,
      alignSelf: 'center',
      paddingHorizontal: horizontalPadding,
    },
  }
}
