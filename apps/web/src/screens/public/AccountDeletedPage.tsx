import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function AccountDeletedPage() {
  return (
    <article className="prose">
      <h1>Conta excluída</h1>
      <p>Seu login, suas regras e a lista de aparelhos foram apagados, e a sessão neste navegador terminou.</p>
      <h2>Falta liberar os aparelhos</h2>
      <p>
        Cada aparelho libera os bloqueios quando voltar a se conectar. No Android, abra o Block Apps com a
        internet ligada. No navegador, deixe-o aberto por alguns minutos.
      </p>
      <p>
        Veja <PageLink path={PATHS.accountDeletion}>o que ainda fica guardado e por quanto tempo</PageLink>.
      </p>
    </article>
  )
}
