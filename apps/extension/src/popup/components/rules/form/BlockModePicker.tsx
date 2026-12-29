import type { BlockMode } from '@block-apps/core'

const MODE_LABELS: ReadonlyArray<{ readonly mode: BlockMode; readonly label: string }> = [
  { mode: 'always', label: 'Bloquear sempre' },
  { mode: 'schedule', label: 'Permitir em horários' },
]

type BlockModePickerProps = {
  readonly selectedMode: BlockMode
  readonly onModeChange: (mode: BlockMode) => void
}

export function BlockModePicker({ selectedMode, onModeChange }: BlockModePickerProps) {
  return (
    <fieldset>
      <legend className="visually-hidden">Quando bloquear</legend>
      <div className="segmented">
        {MODE_LABELS.map(({ mode, label }) => (
          <label key={mode} className="segmented__option">
            <input type="radio" name="block-mode" checked={mode === selectedMode} onChange={() => onModeChange(mode)} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
