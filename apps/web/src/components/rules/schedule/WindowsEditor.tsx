import type { TimeWindow } from '@block-apps/core'
import { useRef } from 'react'
import { DEFAULT_WINDOW } from '../../../rules/drafts/initialSchedule'
import { WeekPreview } from '../../schedule/preview/WeekPreview'
import { WindowFields } from './WindowFields'

type WindowsEditorProps = {
  readonly windows: readonly TimeWindow[]
  readonly onWindowsChange: (windows: readonly TimeWindow[]) => void
}

export function WindowsEditor({ windows, onWindowsChange }: WindowsEditorProps) {
  const addButtonRef = useRef<HTMLButtonElement>(null)

  const replaceWindowAt = (position: number, changedWindow: TimeWindow) =>
    onWindowsChange(windows.map((window, index) => (index === position ? changedWindow : window)))

  const removeWindowAt = (position: number) => {
    onWindowsChange(windows.filter((_, index) => index !== position))
    addButtonRef.current?.focus()
  }

  return (
    <div className="windows-editor">
      {windows.map((window, position) => (
        <WindowFields
          key={position}
          window={window}
          windowNumber={position + 1}
          onWindowChange={(changedWindow) => replaceWindowAt(position, changedWindow)}
          onRemove={() => removeWindowAt(position)}
        />
      ))}
      <button
        ref={addButtonRef}
        type="button"
        className="button button-quiet"
        onClick={() => onWindowsChange([...windows, DEFAULT_WINDOW])}
      >
        Adicionar horário liberado
      </button>
      <WeekPreview windows={windows} />
    </div>
  )
}
