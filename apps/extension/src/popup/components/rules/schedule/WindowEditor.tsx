import type { TimeWindow } from '@block-apps/core'
import { WindowRow } from './WindowRow'
import { DEFAULT_WINDOW } from './defaultWindow'

type WindowEditorProps = {
  windows: readonly TimeWindow[]
  onChange: (windows: TimeWindow[]) => void
}

export function WindowEditor({ windows, onChange }: WindowEditorProps) {
  const replaceAt = (index: number, window: TimeWindow) =>
    onChange(windows.map((current, i) => (i === index ? window : current)))

  const removeAt = (index: number) =>
    onChange(windows.filter((_, i) => i !== index))

  return (
    <div className="stack stack--snug">
      <p className="field__hint">O acesso abre só nestes horários. No resto do tempo, fica bloqueado.</p>
      {windows.map((window, index) => (
        <WindowRow
          key={index}
          window={window}
          onChange={(updated) => replaceAt(index, updated)}
          onRemove={() => removeAt(index)}
        />
      ))}
      <button type="button" className="button button--quiet"
        onClick={() => onChange([...windows, DEFAULT_WINDOW])}>
        Adicionar horário
      </button>
    </div>
  )
}
