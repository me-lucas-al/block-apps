import { radius, spacing } from '@block-apps/design'
import { Image, Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../theme/controlSizes'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { BrandMark } from '../ui/BrandMark'

type HomeHeaderProps = {
  photoUrl?: string | null
  onOpenAccount: () => void
}

export function HomeHeader({ photoUrl, onOpenAccount }: HomeHeaderProps) {
  const textStyles = useTextStyles()
  const styles = useHomeHeaderStyles()

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <BrandMark size={36} />
        <Text accessibilityRole="header" style={textStyles.screenTitle}>
          Block Apps
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Perfil"
        onPress={onOpenAccount}
        style={({ pressed }) => [styles.profileButton, pressed && styles.profilePressed]}
      >
        {photoUrl && <Image source={{ uri: photoUrl }} style={styles.avatar} />}
        <Text style={styles.profileLabel}>Perfil</Text>
      </Pressable>
    </View>
  )
}

const useHomeHeaderStyles = createThemedStyles((colors) => ({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: MINIMUM_CONTROL_HEIGHT,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: colors.controlLine,
  },
  profilePressed: { backgroundColor: colors.sunken },
  avatar: { width: 28, height: 28, borderRadius: 14 },
  profileLabel: { fontSize: 16, fontWeight: '600', color: colors.ink },
}))
