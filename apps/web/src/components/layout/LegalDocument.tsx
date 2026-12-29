import type { ReactNode } from 'react'

type LegalDocumentProps = {
  readonly title: string
  readonly effectiveDate: { readonly iso: string; readonly text: string }
  readonly children: ReactNode
}

export function LegalDocument({ title, effectiveDate, children }: LegalDocumentProps) {
  return (
    <article className="prose">
      <h1>{title}</h1>
      <p className="effective-date">
        Em vigor desde <time dateTime={effectiveDate.iso}>{effectiveDate.text}</time>.
      </p>
      {children}
    </article>
  )
}
