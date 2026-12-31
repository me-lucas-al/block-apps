import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { BrowserProtectionRow } from '../browser/BrowserProtectionRow'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

describe('BrowserProtectionRow', () => {
  afterEach(cleanup)

  it('uses clear labels, system icons and toggles adult and private protections', () => {
    const onTurnOn = vi.fn()
    const onRequestTurnOff = vi.fn()

    const { rerender } = render(
      <BrowserProtectionRow
        target="adult-content"
        state={{ status: 'off' }}
        onTurnOn={onTurnOn}
        onRequestTurnOff={onRequestTurnOff}
        onCancelTurnOff={vi.fn()}
      />,
    )

    expect(screen.getByTestId('icon-shield-alert-outline')).not.toBeNull()
    expect(screen.queryByText('Permitido')).not.toBeNull()
    fireEvent.click(screen.getByRole('switch', { name: 'Ligar: Bloquear conteúdo adulto' }))
    expect(onTurnOn).toHaveBeenCalledOnce()

    rerender(
      <BrowserProtectionRow
        target="private-browsing"
        state={{ status: 'on', ruleId: 'r-priv' }}
        onTurnOn={onTurnOn}
        onRequestTurnOff={onRequestTurnOff}
        onCancelTurnOff={vi.fn()}
      />,
    )

    expect(screen.getByTestId('icon-incognito')).not.toBeNull()
    expect(screen.queryByText('Bloqueado')).not.toBeNull()
    fireEvent.click(screen.getByRole('switch', { name: 'Desligar: Bloquear aba anônima' }))
    expect(onRequestTurnOff).toHaveBeenCalledWith('r-priv')
  })
})
