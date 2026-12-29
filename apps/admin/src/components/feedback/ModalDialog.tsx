import { useId, useLayoutEffect, useRef } from 'react'
import type { ReactNode, SyntheticEvent } from 'react'

type ModalDialogProps = {
  readonly title: string
  readonly locked: boolean
  readonly onDismiss: () => void
  readonly children: ReactNode
}

export function ModalDialog({ title, locked, onDismiss, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  const dismissWithEscape = (event: SyntheticEvent) => {
    event.preventDefault()
    if (!locked) onDismiss()
  }

  return (
    <dialog ref={dialogRef} className="dialog" aria-labelledby={titleId} onCancel={dismissWithEscape}>
      <div className="stack">
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}
