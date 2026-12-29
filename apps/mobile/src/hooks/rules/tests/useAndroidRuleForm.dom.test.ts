import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useAndroidRuleForm } from '../useAndroidRuleForm'

function renderForm(createRule: () => Promise<void>) {
  const closeForm = vi.fn()
  const { result: form } = renderHook(() => useAndroidRuleForm({ createRule, closeForm }))
  act(() => form.current.setPackageName('com.example.social'))
  return { form, closeForm }
}

describe('useAndroidRuleForm', () => {
  afterEach(cleanup)

  it('opens the schedule with one blank window and does not send it', async () => {
    const createRule = vi.fn(async () => undefined)
    const { form } = renderForm(createRule)
    act(() => form.current.setMode('schedule'))

    await act(() => form.current.submitRule())

    expect(form.current.windows).toEqual([{ days: [], start: '', end: '' }])
    expect(form.current.error).toBe('Selecione ao menos um dia em cada horário.')
    expect(createRule).not.toHaveBeenCalled()
  })

  it('creates the rule once when the button is tapped twice', async () => {
    let finishCreating = (): void => undefined
    const createRule = vi.fn(() => new Promise<void>((resolve) => (finishCreating = resolve)))
    const { form, closeForm } = renderForm(createRule)

    act(() => {
      void form.current.submitRule()
      void form.current.submitRule()
    })
    expect(form.current.submitting).toBe(true)
    await act(async () => finishCreating())

    expect(createRule).toHaveBeenCalledOnce()
    expect(closeForm).toHaveBeenCalledOnce()
  })
})
