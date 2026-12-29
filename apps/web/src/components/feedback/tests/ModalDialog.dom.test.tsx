import { cleanup, createEvent, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ModalDialog } from '../ModalDialog'

function renderDialog(locked: boolean) {
  const onDismiss = vi.fn()
  render(
    <ModalDialog title="Nova regra" locked={locked} onDismiss={onDismiss}>
      <button type="button">Cancelar</button>
    </ModalDialog>,
  )
  const dialog = screen.getByRole<HTMLDialogElement>('dialog', { name: 'Nova regra' })
  return { dialog, onDismiss }
}

function closeAsTheBrowserDoes(dialog: HTMLDialogElement) {
  dialog.close()
  fireEvent(dialog, createEvent('close', dialog))
}

describe('ModalDialog', () => {
  afterEach(cleanup)

  it('opens as a modal and is dismissed with Escape', () => {
    const { dialog, onDismiss } = renderDialog(false)

    expect(dialog.open).toBe(true)
    fireEvent(dialog, createEvent('cancel', dialog, { cancelable: true }))
    expect(onDismiss).toHaveBeenCalled()
  })

  it('ignores Escape while a request is in progress', () => {
    const { dialog, onDismiss } = renderDialog(true)

    fireEvent(dialog, createEvent('cancel', dialog, { cancelable: true }))
    expect(onDismiss).not.toHaveBeenCalled()
  })

  it('opens again when the browser closes it during a request', () => {
    const { dialog, onDismiss } = renderDialog(true)

    closeAsTheBrowserDoes(dialog)
    expect(dialog.open).toBe(true)
    expect(onDismiss).not.toHaveBeenCalled()
  })
})
