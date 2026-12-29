import { BLANK_WINDOW } from '@block-apps/core'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { WindowTimes } from '../WindowTimes'

const timePicker = vi.hoisted(() => ({ open: vi.fn() }))

vi.mock('react-native', async () => ({
  ...(await import('../../../../../../tests/helpers/reactNativeStub')),
  Platform: { OS: 'ios' },
}))
vi.mock('@react-native-community/datetimepicker', () => ({
  default: (props: { onValueChange: (event: unknown, moment: Date) => void }) => (
    <button type="button" onClick={() => props.onValueChange({}, new Date(2026, 0, 1, 21, 45))}>
      roda de horas
    </button>
  ),
  DateTimePickerAndroid: timePicker,
}))

describe('WindowTimes on iOS', () => {
  afterEach(cleanup)

  it('saves the chosen hour only after it is confirmed', () => {
    const onChange = vi.fn()
    render(<WindowTimes window={BLANK_WINDOW} onChange={onChange} />)

    fireEvent.click(screen.getByLabelText('Fecha às: não definido'))
    fireEvent.click(screen.getByText('roda de horas'))
    expect(onChange).not.toHaveBeenCalled()

    fireEvent.click(screen.getByText('Usar 21:45'))
    expect(onChange).toHaveBeenCalledWith({ ...BLANK_WINDOW, end: '21:45' })
    expect(screen.queryByText('roda de horas')).toBeNull()
    expect(timePicker.open).not.toHaveBeenCalled()
  })
})
