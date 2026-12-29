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
  const { rules, pendingChanges, loadStatus, create, requestRemoval, cancelChange } = blockRules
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
        {loadStatus === 'loading' && <RuleListSkeleton />}
        {loadStatus === 'failed' && (
          <button type="button" className="button button--quiet" onClick={() => void blockRules.retryLoadingRules()}>
            Tentar de novo
          </button>
        )}
        {loadStatus === 'ready' && selectedSection === 'protection' && (
          <ProtectionList {...listProps} onCreate={create} />
        )}
        {loadStatus === 'ready' && selectedSection !== 'protection' && (
          <RuleList {...listProps} kind={selectedSection} />
        )}
      </section>
    </>
  )
}
