type FormErrorMessageProps = {
  readonly errorMessage: string | null
}

export function FormErrorMessage({ errorMessage }: FormErrorMessageProps) {
  return <div role="alert">{errorMessage && <p className="form-error">{errorMessage}</p>}</div>
}
