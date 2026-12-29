import type { ReactNode } from 'react'
import { useSignOut } from '../../hooks/useSignOut'
import { BrandName } from './BrandName'

export type Page = 'users' | 'account'

const PAGE_LABELS: ReadonlyArray<{ readonly page: Page; readonly label: string }> = [
  { page: 'users', label: 'Usuários' },
  { page: 'account', label: 'Minha conta' },
]

type AppShellProps = {
  email: string
  page: Page
  onNavigate: (page: Page) => void
  children: ReactNode
}

export function AppShell({ email, page: currentPage, onNavigate, children }: AppShellProps) {
  const signOut = useSignOut()

  return (
    <>
      <header className="topbar">
        <div className="topbar__content">
          <BrandName />
          <nav className="topbar__pages" aria-label="Seções do painel">
            {PAGE_LABELS.map(({ page, label }) => (
              <button
                key={page}
                type="button"
                className="topbar__page"
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={() => onNavigate(page)}
              >
                {label}
              </button>
            ))}
          </nav>
          <span className="topbar__email muted" title={email}>{email}</span>
          <button type="button" className="button button--quiet" onClick={() => void signOut()}>Sair</button>
        </div>
      </header>
      <main className="page">{children}</main>
    </>
  )
}
