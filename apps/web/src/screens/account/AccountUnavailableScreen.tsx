import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function AccountUnavailableScreen() {
  return (
    <div className="access card stack">
      <h1>Entrada indisponível</h1>
      <p>O login ainda não está ligado neste endereço. As páginas de informação continuam abertas.</p>
      <PageLink path={PATHS.home} className="button">
        Ir para o início
      </PageLink>
    </div>
  )
}
