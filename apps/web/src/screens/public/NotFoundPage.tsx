import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function NotFoundPage() {
  return (
    <div className="access card stack">
      <h1>Página não encontrada</h1>
      <p>Este endereço não existe no Block Apps. Confira o link ou volte para o início.</p>
      <PageLink path={PATHS.home} className="button">
        Ir para o início
      </PageLink>
    </div>
  )
}
