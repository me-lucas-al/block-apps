import { fontSize, spacing } from '@block-apps/design'
import { Image, Text, View } from 'react-native'
import { useProfilePhoto } from '../../hooks/profile/useProfilePhoto'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useCardStyles } from '../../theme/useCardStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { Button } from '../ui/button/Button'
import { Notice } from '../ui/Notice'

type ProfilePhotoCardProps = {
  email: string
}

export function ProfilePhotoCard({ email }: ProfilePhotoCardProps) {
  const { photoUrl, busy, error, pickAndUpload, remove } = useProfilePhoto()
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()
  const styles = useAvatarStyles()
  const initial = (email.trim()[0] ?? 'P').toUpperCase()

  return (
    <View style={cardStyles.card}>
      <View style={styles.header}>
        {photoUrl ? (
          <Image source={{ uri: photoUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.initial}>{initial}</Text>
          </View>
        )}
        <View style={styles.identity}>
          <Text style={textStyles.muted}>Perfil conectado</Text>
          <Text numberOfLines={1} style={textStyles.itemTitle}>
            {email}
          </Text>
        </View>
      </View>
      <Notice tone="danger" message={error} />
      <View style={styles.actions}>
        <Button
          label={busy ? 'Enviando…' : photoUrl ? 'Trocar foto' : 'Adicionar foto'}
          variant="secondary"
          busy={busy}
          onPress={() => void pickAndUpload()}
        />
        {photoUrl && (
          <Button
            label="Remover foto"
            variant="ghost"
            disabled={busy}
            onPress={() => void remove()}
          />
        )}
      </View>
    </View>
  )
}

const useAvatarStyles = createThemedStyles((colors) => ({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  avatar: { width: 68, height: 68, borderRadius: 34 },
  placeholder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.sunken,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.line,
  },
  initial: { fontSize: fontSize.display, fontWeight: '700', color: colors.primary },
  identity: { flex: 1, gap: spacing.xs },
  actions: { gap: spacing.sm },
}))
