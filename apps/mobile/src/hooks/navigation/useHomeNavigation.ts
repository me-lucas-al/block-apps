import type { BlockGroup } from '@block-apps/core'
import { useCallback, useState } from 'react'
import type { AppTab } from '../../components/navigation/BottomMenu'

export type HomeOverlay =
  | { readonly kind: 'none' }
  | { readonly kind: 'newRule' }
  | { readonly kind: 'ruleDetail'; readonly ruleId: string }
  | { readonly kind: 'groupForm'; readonly group?: BlockGroup }

export function useHomeNavigation() {
  const [activeTab, setActiveTab] = useState<AppTab>('home')
  const [overlay, setOverlay] = useState<HomeOverlay>({ kind: 'none' })

  const closeOverlay = useCallback(() => setOverlay({ kind: 'none' }), [])

  const selectTab = useCallback((tab: AppTab) => {
    setOverlay({ kind: 'none' })
    setActiveTab(tab)
  }, [])

  const openView =
    overlay.kind === 'newRule' ? 'newRule' : activeTab === 'profile' ? 'account' : 'rules'

  return {
    activeTab,
    overlay,
    openView,
    selectTab,
    openNewRule: useCallback(() => setOverlay({ kind: 'newRule' }), []),
    openRuleDetail: useCallback((ruleId: string) => setOverlay({ kind: 'ruleDetail', ruleId }), []),
    openNewGroup: useCallback(() => setOverlay({ kind: 'groupForm' }), []),
    openEditGroup: useCallback((group: BlockGroup) => setOverlay({ kind: 'groupForm', group }), []),
    openAccount: useCallback(() => selectTab('profile'), [selectTab]),
    returnToRules: useCallback(() => selectTab('home'), [selectTab]),
    closeOverlay,
  }
}
