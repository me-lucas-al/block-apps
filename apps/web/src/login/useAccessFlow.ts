import { describeNextLoginStep, type LoginStep } from '@block-apps/api'
import { useEffect, useState } from 'react'
import { navigateTo } from '../routing/navigation'
import { PATHS } from '../routing/routes'
import { useServices } from '../services/ServicesContext'

const LOGIN_STEP: LoginStep = { view: 'login', notice: null }

export function useAccessFlow(creatingAccount: boolean) {
  const { authenticator } = useServices()
  const [step, setStep] = useState<LoginStep>(LOGIN_STEP)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [successNotice, setSuccessNotice] = useState<string | null>(null)

  useEffect(() => setStep(LOGIN_STEP), [creatingAccount])

  const signIn = async () => {
    setSuccessNotice(null)
    setStep(describeNextLoginStep(await authenticator.signInWithPassword(email.trim(), password)))
  }

  const signUp = async () => {
    await authenticator.signUpWithPassword(email.trim(), password)
    setStep({ view: 'confirm_signup' })
  }

  const returnToLogin = () => {
    setStep(LOGIN_STEP)
    navigateTo(PATHS.signIn)
  }

  const returnToLoginAfterConfirmation = () => {
    setSuccessNotice('Conta confirmada. Agora é só entrar.')
    returnToLogin()
  }

  const returnToLoginAfterPasswordReset = () => {
    setPassword('')
    setSuccessNotice('Senha alterada. Entre com a senha nova.')
    returnToLogin()
  }

  return {
    step,
    credentials: { email, password, setEmail, setPassword },
    successNotice,
    signIn,
    signUp,
    returnToLogin,
    returnToLoginAfterConfirmation,
    returnToLoginAfterPasswordReset,
    openPasswordReset: () => setStep({ view: 'forgot_password' }),
  }
}

export type Credentials = ReturnType<typeof useAccessFlow>['credentials']
