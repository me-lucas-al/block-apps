import { useSyncExternalStore } from 'react'
import { readCurrentPath, watchCurrentPath } from '../routing/navigation'
import { readRouteName, type RouteName } from '../routing/routes'

export function useCurrentRoute(): RouteName {
  return readRouteName(useSyncExternalStore(watchCurrentPath, readCurrentPath))
}
