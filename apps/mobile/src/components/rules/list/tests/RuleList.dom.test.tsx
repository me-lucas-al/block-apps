import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ALWAYS_BLOCKED_RULE } from '../../../../../tests/helpers/ruleFixtures'
import { RuleList } from '../RuleList'

vi.mock('react-native', () => import('../../../../../tests/helpers/reactNativeStub'))

const EMPTY_TITLE = 'Nenhum app bloqueado'
const LOADING_LABEL = 'Carregando suas regras…'
const FAILURE = 'Sem conexão'

type ListConditions = {
  hasLoadedRules: boolean
  reloadFailed?: boolean
  error?: string | null
  syncFailure?: string | null
  hasRules?: boolean
}

function renderList(conditions: ListConditions) {
  const { hasLoadedRules, reloadFailed = false, error = null, syncFailure = null, hasRules = false } = conditions
  const retryLoadingRules = vi.fn(async () => undefined)
  render(
    <RuleList
      ruleList={{ hasLoadedRules, reloadFailed, error, retrying: false, retryLoadingRules }}
      rules={hasRules ? [ALWAYS_BLOCKED_RULE] : []}
      syncFailure={syncFailure}
      emptyTitle={EMPTY_TITLE}
      emptyHint="Toque para começar."
      header={null}
      cards={null}
      renderRule={(rule) => <p>{rule.target}</p>}
    />,
  )
  return { retryLoadingRules }
}

describe('RuleList', () => {
  afterEach(cleanup)

  it('shows only the loading state before the first answer', () => {
    renderList({ hasLoadedRules: false })

    expect(screen.queryByLabelText(LOADING_LABEL)).not.toBeNull()
    expect(screen.queryByText(EMPTY_TITLE)).toBeNull()
  })

  it('does not call the list empty when the first load fails', () => {
    const { retryLoadingRules } = renderList({ hasLoadedRules: false, reloadFailed: true, error: FAILURE })

    expect(screen.queryByText(EMPTY_TITLE)).toBeNull()
    expect(screen.queryByLabelText(LOADING_LABEL)).toBeNull()
    fireEvent.click(screen.getByLabelText('Tentar de novo'))
    expect(retryLoadingRules).toHaveBeenCalledOnce()
  })

  it('says the list is empty only after loading it', () => {
    renderList({ hasLoadedRules: true })

    expect(screen.queryByText(EMPTY_TITLE)).not.toBeNull()
  })

  it('keeps the loaded rules on screen when a reload fails', () => {
    renderList({ hasLoadedRules: true, reloadFailed: true, error: FAILURE, hasRules: true })

    expect(screen.queryByText(ALWAYS_BLOCKED_RULE.target)).not.toBeNull()
    expect(screen.queryByText(FAILURE)).not.toBeNull()
  })

  it('does not offer to reload when only a change failed', () => {
    renderList({ hasLoadedRules: true, error: FAILURE, hasRules: true })

    expect(screen.queryByText(FAILURE)).not.toBeNull()
    expect(screen.queryByText('Tentar de novo')).toBeNull()
  })

  it('shows the same failure once when the list and the sync both fail', () => {
    renderList({ hasLoadedRules: true, error: FAILURE, syncFailure: FAILURE })

    expect(screen.getAllByText(FAILURE)).toHaveLength(1)
  })
})
