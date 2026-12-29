type SessionEndNoticeProps = {
  readonly notice: string | null
}

export function SessionEndNotice({ notice }: SessionEndNoticeProps) {
  return <div role="alert">{notice && <p className="session-end-notice">{notice}</p>}</div>
}
