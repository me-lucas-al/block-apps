import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useFormSubmission } from '../useFormSubmission'

class CognitoFailure extends Error {
  constructor(name: string) {
    super('Raw server message')
    this.name = name
  }
}

describe('useFormSubmission', () => {
  afterEach(cleanup)

  it('blocks a second submission while the first one is running', async () => {
    const { result: submission } = renderHook(() => useFormSubmission('Falhou.'))
    let finishSending = (): void => undefined
    const sendForm = vi.fn(() => new Promise<void>((resolve) => (finishSending = resolve)))

    act(() => void submission.current.submitForm(sendForm))
    act(() => void submission.current.submitForm(sendForm))
    expect(submission.current.submitting).toBe(true)
    expect(sendForm).toHaveBeenCalledOnce()

    await act(async () => finishSending())
    expect(submission.current.submitting).toBe(false)
  })

  it('never shows the raw server message', async () => {
    const { result: submission } = renderHook(() => useFormSubmission('Falhou.'))

    await act(() => submission.current.submitForm(() => Promise.reject(new CognitoFailure('CodeMismatchException'))))
    expect(submission.current.error).toBe('Código incorreto. Confira e tente de novo.')

    await act(() => submission.current.submitForm(() => Promise.reject(new CognitoFailure('OddException'))))
    expect(submission.current.error).toBe('Falhou.')
  })
})
