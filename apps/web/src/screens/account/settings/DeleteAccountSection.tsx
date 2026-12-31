import { useState } from 'react'
import { DeletedDataSummary } from '../../../components/account/DeletedDataSummary'
import { useFocusReturn } from '../../../hooks/interaction/useFocusReturn'
import { DeleteAccountDialog } from './DeleteAccountDialog'

type DeleteAccountSectionProps = {
  readonly email: string
  readonly onSessionLost: (notice: string) => void
}

export function DeleteAccountSection({ email, onSessionLost }: DeleteAccountSectionProps) {
  const [confirming, setConfirming] = useState(false)
  const deleteButtonRef = useFocusReturn<HTMLButtonElement>(confirming)

  return (
    <section className="card settings__section">
      <h2>Excluir conta</h2>
      <p>
        Apaga seu login, suas regras, os pedidos em espera e a lista de aparelhos. Cada aparelho libera os
        bloqueios quando voltar a se conectar.
      </p>
      <details className="deleted-data">
        <summary>O que é apagado e o que fica guardado</summary>
        <div className="prose">
          <DeletedDataSummary headingTag="h3" />
        </div>
      </details>
      <button
        ref={deleteButtonRef}
        type="button"
        className="button button--danger-text account-deletion__button"
        onClick={() => setConfirming(true)}
      >
        Excluir conta
      </button>
      {confirming && (
        <DeleteAccountDialog
          email={email}
          onSessionLost={onSessionLost}
          onDismiss={() => setConfirming(false)}
        />
      )}
    </section>
  )
}
