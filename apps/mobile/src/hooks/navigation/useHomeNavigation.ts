import { useCallback, useState } from 'react'

export type HomeView = 'rules' | 'newRule' | 'account'

export function useHomeNavigation() {
  const [openView, setOpenView] = useState<HomeView>('rules')

  return {
    openView,
    openNewRule: useCallback(() => setOpenView('newRule'), []),
    openAccount: useCallback(() => setOpenView('account'), []),
    returnToRules: useCallback(() => setOpenView('rules'), []),
  }
}
