import { describeAuthenticationFailure, describeNextLoginStep, type LoginStep } from '@block-apps/api'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useServices } from '../services/ServicesContext'

const LOGIN_STEP: LoginStep = { view: 'login', notice: null }

export function useLoginFlow() {
  const { authenticator, googleSignIn } = useServices()
  const [step, setStep] = useState<LoginStep>(LOGIN_STEP)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const attemptAuthentication = async (fallbackMessage: string, authenticate: () => Promise<void>) => {
    if (submitting) return
    setError(null)
    setSubmitting(true)
    try {
      await authenticate()
    } catch (failure) {
      setError(describeAuthenticationFailure(failure, fallbackMessage))
    } finally {
      setSubmitting(false)
    }
  }

  const submitLoginForm = (event: FormEvent) => {
    event.preventDefault()
    return attemptAuthentication('Não foi possível entrar. Tente de novo.', async () => {
      const nextStep = describeNextLoginStep(
        await authenticator.signInWithPassword(email.trim(), password),
      )
      if (nextStep.view === 'login') setError(nextStep.notice)
      else setStep(nextStep)
    })
  }

  const startAccountSignUp = () =>
    attemptAuthentication('Não foi possível criar a conta. Tente de novo.', async () => {
      await authenticator.signUpWithPassword(email.trim(), password)
      setStep({ view: 'confirm_signup' })
    })

  const startGoogleSignIn = () =>
    attemptAuthentication('Não foi possível entrar com o Google.', () =>
      googleSignIn.requestGoogleSignIn(),
    )

  const returnToLogin = () => setStep(LOGIN_STEP)
  const openPasswordReset = () => setStep({ view: 'forgot_password' })

  return {
    step,
    email,
    password,
    error,
    submitting,
    setEmail,
    setPassword,
    submitLoginForm,
    startAccountSignUp,
    startGoogleSignIn,
    returnToLogin,
    openPasswordReset,
  }
}
