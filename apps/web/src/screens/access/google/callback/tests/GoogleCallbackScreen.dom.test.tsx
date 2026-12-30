import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GOOGLE_START_FAILURE } from '../../../../../login/google/describeGoogleSignInFailure'
import { GoogleAccountLinkedError } from '../../../../../login/google/GoogleAccountLinkedError'
import type { Services } from '../../../../../services/createServices'
import { ServicesProvider } from '../../../../../services/ServicesContext'
import { GoogleCallbackScreen } from '../GoogleCallbackScreen'

function renderCallback(completeGoogleSignIn: () => Promise<void>, googleSignInAvailable = true) {
  const startGoogleSignIn = vi.fn(async () => undefined)
  const services = {
    googleSignInAvailable,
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

function rejectSignIn(failure: Error) {
  return () => Promise.reject(failure)
}

afterEach(cleanup)

describe('GoogleCallbackScreen', () => {
  it('tells that the account is opening', () => {
    renderCallback(() => new Promise(() => undefined))

    expect(screen.getByRole('status').textContent).toContain('Estamos abrindo sua conta')
  })

  it('starts the second sign in after linking the accounts', async () => {
    const { startGoogleSignIn } = renderCallback(rejectSignIn(new GoogleAccountLinkedError()))

    await screen.findByRole('heading', { name: 'Só mais uma vez' })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar com o Google' }))

    expect(startGoogleSignIn).toHaveBeenCalledOnce()
  })

  it('offers another try and the e-mail after a failure', async () => {
    renderCallback(rejectSignIn(new Error('provider text')))

    await screen.findByRole('heading', { name: 'O login não terminou' })

    expect(screen.getByRole('button', { name: 'Tentar de novo' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Entrar com e-mail' }).getAttribute('href')).toBe('/entrar')
    expect(screen.queryByText(/provider text/)).toBeNull()
  })

  it('tells when Google does not open', async () => {
    const { startGoogleSignIn } = renderCallback(rejectSignIn(new Error('failed')))
    startGoogleSignIn.mockRejectedValueOnce(new Error('blocked'))

    fireEvent.click(await screen.findByRole('button', { name: 'Tentar de novo' }))

    expect(await screen.findByText(GOOGLE_START_FAILURE)).toBeTruthy()
  })

  it('leaves only the e-mail when Google is not available', async () => {
    renderCallback(rejectSignIn(new Error('failed')), false)

    await screen.findByRole('link', { name: 'Entrar com e-mail' })

    expect(screen.queryByRole('button')).toBeNull()
  })
})
