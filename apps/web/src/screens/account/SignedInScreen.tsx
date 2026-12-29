import type { AccountRouteName } from '../../routing/routes'
import { AccountHomeScreen } from './AccountHomeScreen'
import { DevicesScreen } from './devices/DevicesScreen'
import { AccountSettingsScreen } from './settings/AccountSettingsScreen'

type SignedInScreenProps = {
  readonly routeName: AccountRouteName
  readonly email: string
  readonly onSessionEnded: (notice: string) => void
}

export function SignedInScreen({ routeName, email, onSessionEnded }: SignedInScreenProps) {
  switch (routeName) {
    case 'accountDevices':
      return <DevicesScreen onSessionEnded={onSessionEnded} />
    case 'accountSettings':
      return <AccountSettingsScreen email={email} onSessionEnded={onSessionEnded} />
    default:
      return <AccountHomeScreen />
  }
}
