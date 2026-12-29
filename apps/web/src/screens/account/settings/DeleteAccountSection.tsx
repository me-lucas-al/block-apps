import { useState } from 'react'
import { DeletedDataSummary } from '../../../components/account/DeletedDataSummary'
import { ConfirmAccountDeletionForm } from './ConfirmAccountDeletionForm'

type DeletionStep = 'explaining' | 'confirming' | 'cancelled'

type DeleteAccountSectionProps = {
  readonly email: string
  readonly onSessionEnded: (notice: string) => void
}

export function DeleteAccountSection({ email, onSessionEnded }: DeleteAccountSectionProps) {
  const [step, setStep] = useState<DeletionStep>('explaining')

  return (
    <section className="account-block account-deletion">
      <h2>Excluir conta</h2>
      <DeletedDataSummary headingTag="h3" />
      {step === 'confirming' ? (
        <ConfirmAccountDeletionForm
          email={email}
          onSessionEnded={onSessionEnded}
          onCancel={() => setStep('cancelled')}
        />
      ) : (
        <button
          type="button"
          className="button button-danger-quiet"
          autoFocus={step === 'cancelled'}
          onClick={() => setStep('confirming')}
        >
          Excluir conta
        </button>
      )}
    </section>
  )
}
