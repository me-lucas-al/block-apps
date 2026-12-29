import { useState } from 'react'
import { describeAuthFailure } from '../login/failures/describeAuthFailure'
import { useServices } from '../services/ServicesContext'

export function useSignUpCodeResend(email: string) {
  const { authenticator } = useServices()
  const [resending, setResending] = useState(false)
  const [resendNotice, setResendNotice] = useState<string | null>(null)

  const resendSignUpCode = async () => {
    if (resending) return
    setResending(true)
    setResendNotice(null)
    try {
      await authenticator.resendSignUpCode(email)
      setResendNotice('Enviamos outro código. Use o mais recente.')
    } catch (failure) {
      setResendNotice(describeAuthFailure(failure, 'Não foi possível enviar outro código. Tente de novo.'))
    } finally {
      setResending(false)
    }
  }

  return { resending, resendNotice, resendSignUpCode }
}
