import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { BottomMenu } from '../BottomMenu'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

describe('BottomMenu', () => {
  afterEach(cleanup)

  it('renders Início, Grupos and Perfil tabs and notifies selection', () => {
    const onSelectTab = vi.fn()
    render(<BottomMenu activeTab="home" onSelectTab={onSelectTab} />)

    expect(screen.getByTestId('icon-home')).not.toBeNull()
    expect(screen.getByTestId('icon-layers-outline')).not.toBeNull()
    expect(screen.getByTestId('icon-account-circle-outline')).not.toBeNull()

    fireEvent.click(screen.getByRole('tab', { name: 'Grupos' }))
    expect(onSelectTab).toHaveBeenCalledWith('groups')
    fireEvent.click(screen.getByRole('tab', { name: 'Perfil' }))
    expect(onSelectTab).toHaveBeenCalledWith('profile')
  })
})
