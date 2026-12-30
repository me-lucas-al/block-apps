import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { ConfirmSignUpForm } from '../ConfirmSignUpForm'

const EMAIL = 'ana@example.com'

function renderConfirmation(codeJustSent: boolean, resendSignUpCode = vi.fn(async () => undefined)) {
  const services = { authenticator: { resendSignUpCode } } as unknown as Services

  render(
    <ServicesProvider services={services}>
      <ConfirmSignUpForm
        email={EMAIL}
        codeJustSent={codeJustSent}
        onConfirmed={() => undefined}
        onReturnToLogin={() => undefined}
      />
    </ServicesProvider>,
  )
  return { resendSignUpCode }
}

function askForAnotherCode() {
  fireEvent.click(screen.getByRole('button', { name: 'Enviar outro código' }))
}

afterEach(cleanup)

describe('ConfirmSignUpForm', () => {
  it('says that the code was sent right after the sign up', () => {
    renderConfirmation(true)

    expect(screen.getByText(`Enviamos um código de 6 números para ${EMAIL}.`)).toBeTruthy()
  })

  it('does not claim a new code when the person comes from the login', () => {
    renderConfirmation(false)

    expect(screen.queryByText(/Enviamos um código/)).toBeNull()
    expect(screen.getByText(/ainda não foi confirmada/)).toBeTruthy()
  })

  it('sends one code even with repeated clicks', async () => {
    const { resendSignUpCode } = renderConfirmation(false)

    askForAnotherCode()
    askForAnotherCode()

    expect(await screen.findByText('Enviamos outro código. Use o mais recente.')).toBeTruthy()
    expect(resendSignUpCode.mock.calls).toEqual([[EMAIL]])
  })

  it('tells when another code was not sent', async () => {
    renderConfirmation(false, vi.fn(() => Promise.reject(new Error('offline'))))

    askForAnotherCode()

    expect(await screen.findByText('Não foi possível enviar outro código. Tente de novo.')).toBeTruthy()
  })
})
