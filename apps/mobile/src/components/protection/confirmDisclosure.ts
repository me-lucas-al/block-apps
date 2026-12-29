import { Alert } from 'react-native'
import type { ProtectionDisclosure } from '../../ports/protection/ProtectionPort'

export function confirmDisclosure({ title, message }: ProtectionDisclosure): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert(
      title,
      message,
      [
        { text: 'Agora não', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Concordo', onPress: () => resolve(true) },
      ],
      { cancelable: false },
    )
  })
}
