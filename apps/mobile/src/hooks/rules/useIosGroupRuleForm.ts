import { isRuleProtectionCancelled, type NewBlockRule } from '@block-apps/api'
import { BLANK_WINDOW, type BlockMode, type TimeWindow } from '@block-apps/core'
import { useState } from 'react'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { buildIosGroupRule } from '../../rules/buildIosGroupRule'
import { hasChosenApps } from '../../rules/hasChosenApps'
import { ruleErrorMessage } from '../../rules/ruleErrorMessage'
import { useSingleSubmission } from '../forms/useSingleSubmission'
import type { GroupSelectionPort } from '../../ports/groupselection/GroupSelectionPort'

type IosGroupRuleFormDependencies = {
  groupSelection: GroupSelectionPort
  createGroupRule: (rule: NewBlockRule) => Promise<void>
  closeForm: () => void
}

export function useIosGroupRuleForm(dependencies: IosGroupRuleFormDependencies) {
  const { groupSelection, createGroupRule, closeForm } = dependencies
  const [groupName, setGroupName] = useState('')
  const [mode, setMode] = useState<BlockMode>('always')
  const [windows, setWindows] = useState<TimeWindow[]>([BLANK_WINDOW])
  const [appsChosen, setAppsChosen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { submitting, submitOnce } = useSingleSubmission()

  const buildDraft = () => buildIosGroupRule({ groupName, mode, windows })

  const chooseAppsForGroup = async () => {
    const draft = buildIosGroupRule({ groupName, mode: 'always', windows: [] })
    if (draft.error) return setError(ruleErrorMessage(draft.error))
    try {
      setError(null)
      const outcome = await groupSelection.chooseApps(draft.ruleId)
      if (outcome === 'removalPending') groupSelection.discardPendingRemoval(draft.ruleId)
      if (outcome === 'notOwner') setError(ruleErrorMessage('not-owner'))
      if (outcome === 'notAuthorized') setError(ruleErrorMessage('not-authorized'))
      setAppsChosen(await hasChosenApps(groupSelection, draft.ruleId))
    } catch (failure) {
      if (!isRuleProtectionCancelled(failure)) setError(describeAppFailure(failure))
    }
  }

  const sendGroupRule = async () => {
    const draft = buildDraft()
    if (draft.error) return setError(ruleErrorMessage(draft.error))
    if (!(await hasChosenApps(groupSelection, draft.ruleId))) {
      return setError(ruleErrorMessage('no-apps'))
    }
    try {
      setError(null)
      await createGroupRule(draft.rule)
      closeForm()
    } catch (failure) {
      if (!isRuleProtectionCancelled(failure)) setError(describeAppFailure(failure))
    }
  }

  return {
    groupName,
    mode,
    windows,
    appsChosen,
    error,
    changeGroupName: (name: string) => {
      setGroupName(name)
      setAppsChosen(false)
    },
    setMode,
    setWindows,
    chooseAppsForGroup,
    submitting,
    submitGroupRule: () => submitOnce(sendGroupRule),
  }
}
