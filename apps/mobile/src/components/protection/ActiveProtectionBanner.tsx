import { radius, spacing } from '@block-apps/design'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { SystemIcon } from '../ui/SystemIcon'

export function ActiveProtectionBanner() {
  const textStyles = useTextStyles()
  const styles = useBannerStyles()
  const colors = useThemeColors()

  return (
    <View style={styles.banner}>
      <View style={styles.iconWell}>
        <SystemIcon name="shield-check" size={18} color={colors.ok} />
      </View>
      <Text style={textStyles.itemTitle}>Proteção ativa</Text>
    </View>
  )
}

const useBannerStyles = createThemedStyles((colors) => ({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.control,
    backgroundColor: colors.surface,
  },
  iconWell: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.okBg,
  },
}))
