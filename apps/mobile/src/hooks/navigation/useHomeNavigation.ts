import { useCallback, useState } from 'react'

export type HomeView = 'rules' | 'newRule' | 'newGroup' | 'account'

export function useHomeNavigation() {
  const [openView, setOpenView] = useState<HomeView>('rules')

  return {
    openView,
    openNewRule: useCallback(() => setOpenView('newRule'), []),
    openNewGroup: useCallback(() => setOpenView('newGroup'), []),
    openAccount: useCallback(() => setOpenView('account'), []),
    returnToRules: useCallback(() => setOpenView('rules'), []),
  }
}
