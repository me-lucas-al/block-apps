import type { BlockMode, RuleSchedule } from '@block-apps/core'
import { ChoiceGroup, type ChoiceOption } from '../../forms/ChoiceGroup'
import { WindowsEditor } from './WindowsEditor'

const MODE_OPTIONS: readonly ChoiceOption<BlockMode>[] = [
  { choice: 'always', label: 'O tempo todo' },
  {
    choice: 'schedule',
    label: 'Fora dos horários liberados',
    description: 'Você escolhe as horas livres; no resto, fica bloqueado.',
  },
]

type ScheduleFieldsProps = {
  readonly schedule: RuleSchedule
  readonly onScheduleChange: (schedule: RuleSchedule) => void
}

export function ScheduleFields({ schedule, onScheduleChange }: ScheduleFieldsProps) {
  return (
    <>
      <ChoiceGroup
        legend="Quando bloquear"
        options={MODE_OPTIONS}
        selectedChoice={schedule.mode}
        onChoose={(mode) => onScheduleChange({ ...schedule, mode })}
      />
      {schedule.mode === 'schedule' && (
        <WindowsEditor
          windows={schedule.windows}
          onWindowsChange={(windows) => onScheduleChange({ ...schedule, windows })}
        />
      )}
    </>
  )
}
