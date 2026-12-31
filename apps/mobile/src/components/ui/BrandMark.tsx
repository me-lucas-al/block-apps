import { radius } from '@block-apps/design'
import { Image, StyleSheet } from 'react-native'

const BRAND_ICON = require('../../../assets/icon.png')

type BrandMarkProps = {
  size?: number
}

export function BrandMark({ size = 36 }: BrandMarkProps) {
  return (
    <Image
      source={BRAND_ICON}
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={[styles.icon, { width: size, height: size, borderRadius: Math.min(radius.control, size / 4) }]}
    />
  )
}

const styles = StyleSheet.create({
  icon: { resizeMode: 'cover' },
})
