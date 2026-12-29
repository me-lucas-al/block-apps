import { PATHS } from '../../routing/routes'
import { PageLink } from './PageLink'

type SiteHeaderProps = {
  readonly showSignIn: boolean
}

export function SiteHeader({ showSignIn }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <PageLink path={PATHS.home} className="brand">
        <span className="brand-mark" aria-hidden="true" />
        Block Apps
      </PageLink>
      {showSignIn && (
        <nav aria-label="Conta">
          <PageLink path={PATHS.signIn} className="nav-link">
            Entrar
          </PageLink>
        </nav>
      )}
    </header>
  )
}
