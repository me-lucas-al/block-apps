import { spacing } from '@block-apps/design'
import { Image, Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../theme/controlSizes'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'
import { useThemeColors } from '../../theme/useThemeColors'
import { BrandMark } from '../ui/BrandMark'
import { SystemIcon } from '../ui/SystemIcon'

type HomeHeaderProps = {
  photoUrl?: string | null
  onOpenAccount?: () => void
}

export function HomeHeader({ photoUrl, onOpenAccount }: HomeHeaderProps) {
  const styles = useHomeHeaderStyles()
  const colors = useThemeColors()

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <BrandMark size={30} />
        <Text accessibilityRole="header" style={styles.brandTitle}>
          Block Apps
        </Text>
      </View>
      {onOpenAccount && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Perfil"
          onPress={onOpenAccount}
          style={({ pressed }) => [styles.profileButton, pressed && styles.profilePressed]}
        >
          {photoUrl ? (
            <Image source={{ uri: photoUrl }} style={styles.avatar} />
          ) : (
            <SystemIcon name="account-circle-outline" size={22} color={colors.primary} />
          )}
          <Text style={styles.profileLabel}>Perfil</Text>
        </Pressable>
      )}
    </View>
  )
}

const useHomeHeaderStyles = createThemedStyles((colors) => ({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 46,
  },
  brand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 21,
    lineHeight: 26,
    letterSpacing: -0.3,
    includeFontPadding: false,
    color: colors.ink,
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: MINIMUM_CONTROL_HEIGHT,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.sunken,
  },
  profilePressed: { opacity: 0.75 },
  avatar: { width: 26, height: 26, borderRadius: 13 },
  profileLabel: {
    fontFamily: fontFamily.bodySemi,
    fontSize: 13,
    fontWeight: '600',
    color: colors.ink,
  },
}))
