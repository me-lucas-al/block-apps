import { PATHS } from '../../routing/routes'
import { PageLink } from './PageLink'

type SiteFooterProps = {
  readonly supportEmail: string | null
}

export function SiteFooter({ supportEmail }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <nav aria-label="Informações">
        <PageLink path={PATHS.privacy}>Privacidade</PageLink>
        <PageLink path={PATHS.terms}>Termos de uso</PageLink>
        <PageLink path={PATHS.accountDeletion}>Excluir a conta</PageLink>
        {supportEmail && <a href={`mailto:${supportEmail}`}>{supportEmail}</a>}
      </nav>
    </footer>
  )
}
