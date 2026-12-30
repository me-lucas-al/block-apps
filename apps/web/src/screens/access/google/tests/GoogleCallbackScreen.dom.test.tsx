import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GoogleAccountLinkedError } from '../../../../login/google/GoogleAccountLinkedError'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { GoogleCallbackScreen } from '../GoogleCallbackScreen'

function renderCallback(completeGoogleSignIn: () => Promise<void>) {
  const startGoogleSignIn = vi.fn(async () => undefined)
  const services = {
    completeGoogleSignIn: { completeGoogleSignIn },
    startGoogleSignIn: { startGoogleSignIn },
  } as unknown as Services

  render(
    <ServicesProvider services={services}>
      <GoogleCallbackScreen />
    </ServicesProvider>,
  )
  return { startGoogleSignIn }
}

afterEach(cleanup)

describe('GoogleCallbackScreen', () => {
  it('tells that the account is opening', () => {
    renderCallback(() => new Promise(() => undefined))

    expect(screen.getByRole('status').textContent).toContain('Estamos abrindo sua conta')
  })

  it('starts the second sign in after linking the accounts', async () => {
    const { startGoogleSignIn } = renderCallback(() => Promise.reject(new GoogleAccountLinkedError()))

    await screen.findByRole('heading', { name: 'Só mais uma vez' })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar com o Google' }))

    expect(startGoogleSignIn).toHaveBeenCalledOnce()
  })

  it('offers another try and the e-mail after a failure', async () => {
    renderCallback(() => Promise.reject(new Error('provider text')))

    await screen.findByRole('heading', { name: 'O login não terminou' })

    expect(screen.getByRole('button', { name: 'Tentar de novo' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Entrar com e-mail' }).getAttribute('href')).toBe('/entrar')
    expect(screen.queryByText(/provider text/)).toBeNull()
  })
})
