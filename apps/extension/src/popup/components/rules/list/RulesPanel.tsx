import { useId, useState } from 'react'
import { useBlockRules } from '../../../hooks/useBlockRules'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { RuleForm } from '../form/RuleForm'
import type { PopupSection } from '../popupSections'
import { ProtectionList } from '../protections/ProtectionList'
import { RuleList } from './RuleList'
import { RuleListSkeleton } from './RuleListSkeleton'
import { buildTabId, SectionTabs } from './SectionTabs'

export function RulesPanel() {
  const blockRules = useBlockRules()
  const { rules, pendingChanges, hasLoadedRules, retrying, create, requestRemoval, cancelChange } = blockRules
  const loadFailed = blockRules.loadStatus === 'failed'
  const [selectedSection, setSelectedSection] = useState<PopupSection>('site')
  const panelId = useId()
  const listProps = {
    rules,
    pendingChanges,
    onRemove: (ruleId: string) => void requestRemoval(ruleId),
    onCancel: (changeId: string) => void cancelChange(changeId),
  }

  return (
    <>
      <SectionTabs panelId={panelId} selectedSection={selectedSection} onSelect={setSelectedSection} />
      <section id={panelId} role="tabpanel" aria-labelledby={buildTabId(panelId, selectedSection)} className="stack">
        {selectedSection !== 'protection' && (
          <RuleForm key={selectedSection} kind={selectedSection} onSubmit={create} />
        )}
        <ErrorNotice message={blockRules.error} />
        {!hasLoadedRules && !loadFailed && <RuleListSkeleton />}
        {loadFailed && (
          <button type="button" className="button button--quiet" aria-busy={retrying} onClick={() => void blockRules.retryLoadingRules()}>
            {retrying ? 'Tentando…' : 'Tentar de novo'}
          </button>
        )}
        {hasLoadedRules && selectedSection === 'protection' && (
          <ProtectionList {...listProps} onCreate={create} />
        )}
        {hasLoadedRules && selectedSection !== 'protection' && (
          <RuleList {...listProps} kind={selectedSection} />
        )}
      </section>
    </>
  )
}
