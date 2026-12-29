import type { ReactNode } from 'react'
import { BrandName } from './BrandName'

type AuthCardProps = {
  readonly title: string
  readonly explanation?: ReactNode
  readonly children: ReactNode
}

export function AuthCard({ title, explanation, children }: AuthCardProps) {
  return (
    <main className="auth">
      <BrandName />
      <section className="auth__card card stack">
        <header className="stack stack--snug">
          <h1>{title}</h1>
          {explanation && <p className="muted">{explanation}</p>}
        </header>
        {children}
      </section>
    </main>
  )
}
