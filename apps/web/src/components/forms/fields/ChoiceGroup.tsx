import { useId } from 'react'

export type ChoiceOption<Choice extends string> = {
  readonly choice: Choice
  readonly label: string
  readonly description: string
}

type ChoiceGroupProps<Choice extends string> = {
  readonly legend: string
  readonly options: readonly ChoiceOption<Choice>[]
  readonly selectedChoice: Choice | null
  readonly onChoose: (choice: Choice) => void
}

export function ChoiceGroup<Choice extends string>(props: ChoiceGroupProps<Choice>) {
  const groupName = useId()

  return (
    <fieldset className="choice-group">
      <legend className="field__label">{props.legend}</legend>
      <div className="choice-list">
        {props.options.map(({ choice, label, description }) => (
          <label key={choice} className="check choice-list__option">
            <input
              type="radio"
              name={groupName}
              checked={choice === props.selectedChoice}
              onChange={() => props.onChoose(choice)}
            />
            <span>
              {label}
              <span className="field__hint">{description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
