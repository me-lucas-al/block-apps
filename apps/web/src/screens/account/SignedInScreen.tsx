import type { SignedInRouteName } from '../../routing/routes'
import { AccountHomeScreen } from './home/AccountHomeScreen'
import { DevicesScreen } from './devices/DevicesScreen'
import { RulesScreen } from './rules/RulesScreen'
import { AccountSettingsScreen } from './settings/AccountSettingsScreen'

type SignedInScreenProps = {
  readonly routeName: SignedInRouteName
  readonly email: string
  readonly onSessionLost: (notice: string) => void
}

export function SignedInScreen({ routeName, email, onSessionLost }: SignedInScreenProps) {
  switch (routeName) {
    case 'account':
      return <AccountHomeScreen onSessionLost={onSessionLost} />
    case 'rules':
      return <RulesScreen onSessionLost={onSessionLost} />
    case 'accountDevices':
      return <DevicesScreen onSessionLost={onSessionLost} />
    case 'accountSettings':
      return <AccountSettingsScreen email={email} onSessionLost={onSessionLost} />
  }
}
