import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ALWAYS_BLOCKED_RULE,
  SCHEDULED_RULE,
  buildPendingChange,
} from '../../../../../tests/helpers/ruleFixtures'
import { BlockRuleItem } from '../BlockRuleItem'

vi.mock('react-native', () => import('../../../../../tests/helpers/reactNativeStub'))

function renderItem(props: Partial<Parameters<typeof BlockRuleItem>[0]> = {}) {
  const callbacks = { onRemove: vi.fn(), onCancel: vi.fn() }
  render(
    <BlockRuleItem
      rule={ALWAYS_BLOCKED_RULE}
      label="Rede social"
      pendingChange={undefined}
      {...callbacks}
      {...props}
    />,
  )
  return callbacks
}

describe('BlockRuleItem', () => {
  afterEach(cleanup)

  it('describes every allowed window and lights it on the day strip', () => {
    renderItem({ rule: SCHEDULED_RULE })

    expect(screen.queryByText('Permitido seg a sex, 18:00 às 20:00')).not.toBeNull()
    expect(screen.queryByText('Permitido sáb, 22:00 às 02:00 do dia seguinte')).not.toBeNull()
    expect(screen.getAllByTestId('open-segment')).toHaveLength(3)
  })

  it('opens rule detail with chevron instead of inline trash when onOpenDetail is set', () => {
    const onOpenDetail = vi.fn()
    renderItem({ rule: SCHEDULED_RULE, onOpenDetail, onRemove: undefined, onCancel: undefined })

    expect(screen.getByTestId('icon-chevron-right')).not.toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Rede social' }))
    expect(onOpenDetail).toHaveBeenCalledWith(SCHEDULED_RULE.id)
  })

  it('asks for the removal of the rule when used without detail view', () => {
    const { onRemove } = renderItem()

    fireEvent.click(screen.getByLabelText('Remover Rede social'))
    expect(onRemove).toHaveBeenCalledWith(ALWAYS_BLOCKED_RULE.id)
  })

  it('names what is canceled while a removal is waiting', () => {
    const { onCancel } = renderItem({ pendingChange: buildPendingChange('delete') })

    fireEvent.click(screen.getByText('Cancelar remoção'))
    expect(onCancel).toHaveBeenCalledWith(ALWAYS_BLOCKED_RULE.id)
  })

  it('does not call a schedule change a removal', () => {
    renderItem({ pendingChange: buildPendingChange('update') })

    expect(screen.queryByText('Cancelar alteração')).not.toBeNull()
  })
})
