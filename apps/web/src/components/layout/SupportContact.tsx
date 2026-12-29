type SupportContactProps = {
  readonly supportEmail: string | null
  readonly purpose: string
}

export function SupportContact({ supportEmail, purpose }: SupportContactProps) {
  if (!supportEmail) return null
  return (
    <p>
      {purpose}, escreva para <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
    </p>
  )
}
