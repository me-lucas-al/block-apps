import { useState } from 'react'
import { launchMobileGoogleAuth } from '../adapters/auth/mobileGoogleAuth'
import { useServices } from '../services/ServicesContext'
import { describeNextLoginStep, type LoginStep } from './describeNextLoginStep'
import { useFormSubmission } from './useFormSubmission'

const LOGIN_STEP: LoginStep = { step: 'login', notice: null }
const MISSING_CREDENTIALS_NOTICE = 'Preencha o e-mail e a senha.'

export function useLoginFlow() {
  const { authenticator } = useServices()
  const [loginStep, setLoginStep] = useState<LoginStep>(LOGIN_STEP)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { submitting, error, setError, submitForm } = useFormSubmission(
    'Não foi possível entrar. Tente de novo.',
  )
  const credentialsAreMissing = !email.trim() || !password

  const submitLoginForm = async () => {
    if (credentialsAreMissing) return setError(MISSING_CREDENTIALS_NOTICE)
    await submitForm(async () => {
      const signInResult = await authenticator.signInWithPassword(email.trim(), password)
      const nextStep = describeNextLoginStep(signInResult)
      if (nextStep.step === 'login') setError(nextStep.notice)
      else setLoginStep(nextStep)
    })
  }

  const startAccountSignUp = async () => {
    if (credentialsAreMissing) return setError(MISSING_CREDENTIALS_NOTICE)
    await submitForm(async () => {
      await authenticator.signUpWithPassword(email.trim(), password)
      setLoginStep({ step: 'confirm_signup' })
    }, 'Não foi possível criar a conta. Tente de novo.')
  }

  const startGoogleSignIn = () =>
    submitForm(async () => {
      await launchMobileGoogleAuth(authenticator)
    }, 'Não foi possível entrar com o Google.')

  const returnToLogin = () => setLoginStep(LOGIN_STEP)
  const openPasswordReset = () => setLoginStep({ step: 'forgot_password' })

  return {
    loginStep,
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
