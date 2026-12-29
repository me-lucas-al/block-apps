import { StyleSheet, Text, View } from 'react-native'
import { useDeleteAccount } from '../../hooks/session/useDeleteAccount'
import { useSignOut } from '../../hooks/session/useSignOut'
import { colors } from '../../theme'
import { Button } from '../ui/Button'

type HomeHeaderProps = {
  email: string
}

export function HomeHeader({ email }: HomeHeaderProps) {
  const signOut = useSignOut()
  const { deleting, askToDeleteAccount } = useDeleteAccount()
  return (
    <View style={styles.header}>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.actions}>
        <Button
          label={deleting ? 'Excluindo…' : 'Excluir conta'}
          variant="secondary"
          disabled={deleting}
          onPress={askToDeleteAccount}
        />
        <Button label="Sair" variant="secondary" onPress={() => void signOut()} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  header: { gap: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  email: { color: colors.muted },
})
