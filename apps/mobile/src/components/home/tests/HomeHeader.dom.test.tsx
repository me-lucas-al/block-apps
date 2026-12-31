import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HomeHeader } from '../HomeHeader'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

describe('HomeHeader', () => {
  afterEach(cleanup)

  it('shows brand mark, Perfil button and profile avatar when present', () => {
    const onOpenAccount = vi.fn()
    render(<HomeHeader photoUrl="https://s3.test/avatars/u1" onOpenAccount={onOpenAccount} />)

    expect(screen.queryByText('Block Apps')).not.toBeNull()
    const profileButton = screen.getByRole('button', { name: 'Perfil' })
    expect(profileButton).not.toBeNull()
    const images = [...document.querySelectorAll('img')]
    expect(images.some((img) => img.getAttribute('src') === 'https://s3.test/avatars/u1')).toBe(true)

    fireEvent.click(profileButton)
    expect(onOpenAccount).toHaveBeenCalledOnce()
  })

  it('falls back to real system profile icon when user has no photo', () => {
    render(<HomeHeader photoUrl={null} onOpenAccount={vi.fn()} />)

    expect(screen.getByTestId('icon-account-circle-outline')).not.toBeNull()
  })
})
