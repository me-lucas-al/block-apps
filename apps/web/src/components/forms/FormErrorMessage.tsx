type FormErrorMessageProps = {
  readonly errorMessage: string | null
}

export function FormErrorMessage({ errorMessage }: FormErrorMessageProps) {
  return (
    <div role="alert" className="live-region">
      {errorMessage && <p className="notice notice--danger">{errorMessage}</p>}
    </div>
  )
}
