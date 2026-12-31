import { Image, Pressable, Text, View } from 'react-native'
import { useProfilePhoto } from '../../hooks/profile/useProfilePhoto'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { Notice } from '../ui/Notice'
import { SystemIcon } from '../ui/SystemIcon'

export function ProfilePhotoCard({ email }: { email: string }) {
  const { photoUrl, busy, error, pickAndUpload, remove } = useProfilePhoto()
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useAvatarStyles()
  const initial = (email.trim()[0] ?? 'P').toUpperCase()

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {photoUrl ? (
          <Image source={{ uri: photoUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.initial}>{initial}</Text>
          </View>
        )}
        <View style={styles.identity}>
          <Text numberOfLines={1} style={textStyles.itemTitle}>
            {email}
          </Text>
          <Text style={textStyles.muted}>
            {photoUrl ? 'Foto sincronizada na conta' : 'Adicione uma foto ao perfil'}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={photoUrl ? 'Trocar foto' : 'Adicionar foto'}
          disabled={busy}
          onPress={() => void pickAndUpload()}
          style={styles.actionButton}
        >
          <SystemIcon name="camera-outline" size={18} color={colors.primary} />
          <Text style={styles.actionText}>{busy ? '…' : 'Foto'}</Text>
        </Pressable>
      </View>
      {photoUrl && (
        <Pressable accessibilityRole="button" accessibilityLabel="Remover foto" disabled={busy} onPress={() => void remove()}>
          <Text style={styles.removeText}>Remover foto</Text>
        </Pressable>
      )}
      <Notice tone="danger" message={error} />
    </View>
  )
}

const useAvatarStyles = createThemedStyles((colors) => ({
  wrapper: { paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  placeholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.sunken,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.line,
  },
  initial: { fontFamily: fontFamily.heading, fontSize: 22, fontWeight: '700', color: colors.primary },
  identity: { flex: 1, minWidth: 0, gap: 3 },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44, paddingHorizontal: 6 },
  actionText: { fontFamily: fontFamily.bodySemi, fontSize: 14, fontWeight: '600', color: colors.primary },
  removeText: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.mutedInk, paddingVertical: 4 },
}))
