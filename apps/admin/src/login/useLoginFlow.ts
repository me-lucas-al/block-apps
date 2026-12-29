import { useState } from 'react'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'
import { describeNextLoginStep, type LoginStep } from './describeNextLoginStep'

const LOGIN_STEP: LoginStep = { view: 'login', notice: null }

export function useLoginFlow() {
  const { authenticator } = useServices()
  const [step, setStep] = useState<LoginStep>(LOGIN_STEP)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    setStep(LOGIN_STEP)
    setStep(describeNextLoginStep(await authenticator.signInWithPassword(email.trim(), password)))
  })

  const returnToLogin = () => setStep(LOGIN_STEP)
  const openPasswordReset = () => setStep({ view: 'reset_password' })

  return {
    step,
    email,
    password,
    submitting,
    error: error ?? (step.view === 'login' ? step.notice : null),
    setEmail,
    setPassword,
    submitLoginForm: submitForm,
    returnToLogin,
    openPasswordReset,
  }
}
