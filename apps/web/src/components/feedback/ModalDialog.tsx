import { useId, useLayoutEffect, useRef } from 'react'
import type { ReactNode, SyntheticEvent } from 'react'

type ModalDialogProps = {
  readonly title: string
  readonly locked?: boolean
  readonly onDismiss: () => void
  readonly children: ReactNode
}

export function ModalDialog({ title, locked = false, onDismiss, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  const dismissWithEscape = (event: SyntheticEvent) => {
    if (event.target !== dialogRef.current) return
    event.preventDefault()
    if (!locked) onDismiss()
  }

  const dismissWhenClosedByBrowser = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    if (locked) dialog.showModal()
    else onDismiss()
  }

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby={titleId}
      onCancel={dismissWithEscape}
      onClose={dismissWhenClosedByBrowser}
    >
      <div className="stack">
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}
