import { useEffect, useId, useRef } from 'react'

type ConfirmRemovalDialogProps = {
  readonly question: string
  readonly confirmLabel: string
  readonly onConfirm: () => void
  readonly onClose: () => void
}

export function ConfirmRemovalDialog(props: ConfirmRemovalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const keepButtonRef = useRef<HTMLButtonElement>(null)
  const questionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    keepButtonRef.current?.focus()
  }, [])

  const closeDialog = () => dialogRef.current?.close()

  const confirmAndClose = () => {
    closeDialog()
    props.onConfirm()
  }

  return (
    <dialog ref={dialogRef} className="dialog" aria-labelledby={questionId} onClose={props.onClose}>
      <h2 id={questionId}>{props.question}</h2>
      <p>
        O bloqueio continua até o fim da espera de segurança da conta, de 24 horas por padrão. Até lá,
        você pode cancelar o pedido.
      </p>
      <div className="button-row">
        <button type="button" className="button" onClick={confirmAndClose}>
          {props.confirmLabel}
        </button>
        <button
          ref={keepButtonRef}
          type="button"
          className="button button-quiet"
          onClick={closeDialog}
        >
          Manter bloqueio
        </button>
      </div>
    </dialog>
  )
}
