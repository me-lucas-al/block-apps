import { ACCOUNT_DELETION_CONFIRMATION } from '@block-apps/api'
import { useId, useState } from 'react'
import { useDeleteAccount } from '../../hooks/useDeleteAccount'
import { ErrorNotice } from '../layout/ErrorNotice'

export function DeleteAccountSection() {
  const { step, error, askForConfirmation, keepAccount, deleteAccount } = useDeleteAccount()
  const [accountKept, setAccountKept] = useState(false)
  const questionId = useId()

  const closeConfirmation = () => {
    setAccountKept(true)
    keepAccount()
  }

  if (step === 'deleted') {
    return <p className="notice" role="status">Conta excluída. Liberando os bloqueios…</p>
  }
  if (step === 'idle') {
    return (
      <>
        <ErrorNotice message={error} />
        <button type="button" className="button button--danger-text" autoFocus={accountKept} onClick={askForConfirmation}>
          Excluir conta
        </button>
      </>
    )
  }

  const deleting = step === 'deleting'
  return (
    <div className="notice notice--danger" role="group" aria-labelledby={questionId}>
      <strong id={questionId}>Excluir sua conta?</strong>
      <p>{ACCOUNT_DELETION_CONFIRMATION}</p>
      <button type="button" className="button button--quiet button--wide" autoFocus disabled={deleting} onClick={closeConfirmation}>
        Manter conta
      </button>
      <button type="button" className="button button--danger button--wide" disabled={deleting} aria-busy={deleting} onClick={() => void deleteAccount()}>
        {deleting ? 'Excluindo…' : 'Excluir conta'}
      </button>
    </div>
  )
}
