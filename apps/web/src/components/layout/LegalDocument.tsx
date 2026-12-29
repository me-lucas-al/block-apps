import type { ReactNode } from 'react'

const EFFECTIVE_DATE = { iso: '2026-12-28', text: '28 de dezembro de 2026' }

type LegalDocumentProps = {
  readonly title: string
  readonly children: ReactNode
}

export function LegalDocument({ title, children }: LegalDocumentProps) {
  return (
    <article className="prose">
      <h1>{title}</h1>
      <p className="effective-date">
        Em vigor desde <time dateTime={EFFECTIVE_DATE.iso}>{EFFECTIVE_DATE.text}</time>.
      </p>
      {children}
    </article>
  )
}
