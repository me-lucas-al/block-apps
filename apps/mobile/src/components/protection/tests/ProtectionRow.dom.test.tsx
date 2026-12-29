import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ProtectionRow } from '../ProtectionRow'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

function renderProtection(active: boolean) {
  render(
    <ProtectionRow
      title="Serviço de acessibilidade"
      description="Necessário para bloquear."
      active={active}
      actionLabel="Ativar"
      onAction={() => undefined}
    />,
  )
}

describe('ProtectionRow', () => {
  afterEach(cleanup)

  it('says in words that the protection is working', () => {
    renderProtection(true)

    expect(screen.queryByText('Funcionando')).not.toBeNull()
    expect(screen.queryByText('Ativar')).toBeNull()
  })

  it('says in words that the protection is missing and offers the action', () => {
    renderProtection(false)

    expect(screen.queryByText('Falta ativar')).not.toBeNull()
    expect(screen.queryByLabelText('Ativar: Serviço de acessibilidade')).not.toBeNull()
  })
})
