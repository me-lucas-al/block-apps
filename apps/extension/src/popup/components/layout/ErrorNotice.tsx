type ErrorNoticeProps = {
  readonly message: string | null
}

export function ErrorNotice({ message }: ErrorNoticeProps) {
  if (!message) return null
  return <p className="notice notice--danger" role="alert">{message}</p>
}
