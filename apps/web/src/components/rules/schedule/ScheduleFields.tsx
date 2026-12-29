import type { BlockMode, RuleSchedule } from '@block-apps/core'
import { SegmentedChoice, type SegmentOption } from '../../forms/fields/SegmentedChoice'
import { WindowsEditor } from './WindowsEditor'

const MODE_OPTIONS: readonly SegmentOption<BlockMode>[] = [
  { choice: 'always', label: 'Bloquear sempre' },
  { choice: 'schedule', label: 'Permitir em horários' },
]

type ScheduleFieldsProps = {
  readonly schedule: RuleSchedule
  readonly onScheduleChange: (schedule: RuleSchedule) => void
}

export function ScheduleFields({ schedule, onScheduleChange }: ScheduleFieldsProps) {
  return (
    <>
      <SegmentedChoice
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
