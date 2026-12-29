import { useServices } from '../services/ServicesContext'
import { AppHomeScreen } from './home/AppHomeScreen'
import { GroupHomeScreen } from './home/GroupHomeScreen'

type HomeScreenProps = {
  email: string
  syncFailure: string | null
}

export function HomeScreen({ email, syncFailure }: HomeScreenProps) {
  const { groupSelection } = useServices()
  if (!groupSelection) return <AppHomeScreen email={email} syncFailure={syncFailure} />
  return <GroupHomeScreen email={email} syncFailure={syncFailure} groupSelection={groupSelection} />
}
