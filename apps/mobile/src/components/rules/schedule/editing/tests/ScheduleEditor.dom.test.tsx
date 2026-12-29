import { BLANK_WINDOW } from '@block-apps/core'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ScheduleEditor } from '../ScheduleEditor'

const timePicker = vi.hoisted(() => ({ open: vi.fn() }))

vi.mock('react-native', () => import('../../../../../../tests/helpers/reactNativeStub'))
vi.mock('@react-native-community/datetimepicker', () => ({
  default: () => null,
  DateTimePickerAndroid: timePicker,
}))

describe('ScheduleEditor', () => {
  afterEach(() => {
    cleanup()
    timePicker.open.mockReset()
  })

  it('starts blank and reads each day by its full name', () => {
    const onChange = vi.fn()
    render(<ScheduleEditor windows={[BLANK_WINDOW]} onChange={onChange} />)

    expect(screen.queryByLabelText('Abre às: não definido')).not.toBeNull()
    expect(screen.queryByLabelText('Fecha às: não definido')).not.toBeNull()
    expect(screen.queryAllByTestId('open-segment')).toHaveLength(0)
    fireEvent.click(screen.getByLabelText('Quarta-feira'))
    expect(onChange).toHaveBeenCalledWith([{ ...BLANK_WINDOW, days: [3] }])
  })

  it('saves the hour confirmed in the 24-hour Android picker', () => {
    const onChange = vi.fn()
    render(<ScheduleEditor windows={[BLANK_WINDOW]} onChange={onChange} />)

    fireEvent.click(screen.getByLabelText('Abre às: não definido'))
    const pickerOptions = timePicker.open.mock.calls[0]?.[0]
    expect(pickerOptions).toMatchObject({ mode: 'time', is24Hour: true })
    pickerOptions.onValueChange({}, new Date(2026, 0, 1, 7, 5))

    expect(onChange).toHaveBeenCalledWith([{ ...BLANK_WINDOW, start: '07:05' }])
  })

  it('leaves the time blank when the picker is dismissed', () => {
    const onChange = vi.fn()
    render(<ScheduleEditor windows={[BLANK_WINDOW]} onChange={onChange} />)

    fireEvent.click(screen.getByLabelText('Fecha às: não definido'))
    timePicker.open.mock.calls[0]?.[0].onDismiss()

    expect(onChange).not.toHaveBeenCalled()
  })
})
