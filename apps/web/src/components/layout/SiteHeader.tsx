import { PATHS } from '../../routing/routes'
import { BrandLink } from './BrandLink'
import { PageLink } from './PageLink'

type SiteHeaderProps = {
  readonly showSignIn: boolean
}

export function SiteHeader({ showSignIn }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__content">
        <BrandLink />
        {showSignIn && (
          <nav aria-label="Conta">
            <PageLink path={PATHS.signIn} className="button button--quiet">
              Entrar
            </PageLink>
          </nav>
        )}
      </div>
    </header>
  )
}
