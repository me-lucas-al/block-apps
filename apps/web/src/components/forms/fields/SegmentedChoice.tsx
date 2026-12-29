import { useId } from 'react'

export type SegmentOption<Choice extends string> = {
  readonly choice: Choice
  readonly label: string
}

type SegmentedChoiceProps<Choice extends string> = {
  readonly legend: string
  readonly options: readonly SegmentOption<Choice>[]
  readonly selectedChoice: Choice
  readonly explanation?: string
  readonly onChoose: (choice: Choice) => void
}

export function SegmentedChoice<Choice extends string>(props: SegmentedChoiceProps<Choice>) {
  const groupName = useId()
  const explanationId = `${groupName}-explanation`

  return (
    <fieldset className="choice-group" aria-describedby={props.explanation ? explanationId : undefined}>
      <legend className="field__label">{props.legend}</legend>
      <div className="segmented">
        {props.options.map(({ choice, label }) => (
          <label key={choice} className="segmented__option">
            <input
              type="radio"
              name={groupName}
              checked={choice === props.selectedChoice}
              onChange={() => props.onChoose(choice)}
            />
            {label}
          </label>
        ))}
      </div>
      {props.explanation && (
        <p id={explanationId} className="field__hint">
          {props.explanation}
        </p>
      )}
    </fieldset>
  )
}
