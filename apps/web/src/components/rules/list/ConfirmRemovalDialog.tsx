import { ModalDialog } from '../../feedback/ModalDialog'

type ConfirmRemovalDialogProps = {
  readonly question: string
  readonly confirmLabel: string
  readonly onConfirm: () => void
  readonly onClose: () => void
}

export function ConfirmRemovalDialog(props: ConfirmRemovalDialogProps) {
  const closeAndConfirm = () => {
    props.onClose()
    props.onConfirm()
  }

  return (
    <ModalDialog title={props.question} onDismiss={props.onClose}>
      <p>
        O bloqueio continua até o fim da espera de segurança da conta, de 24 horas por padrão. Até lá,
        você pode cancelar o pedido.
      </p>
      <div className="dialog__actions">
        <button type="button" className="button button--quiet" onClick={props.onClose}>
          Manter bloqueio
        </button>
        <button type="button" className="button button--danger" onClick={closeAndConfirm}>
          {props.confirmLabel}
        </button>
      </div>
    </ModalDialog>
  )
}
