import { PageLink } from '../../components/layout/PageLink'
import { PATHS } from '../../routing/routes'

export function AccountHomeScreen() {
  return (
    <section className="prose">
      <h1>Sua conta</h1>
      <p>
        Em <PageLink path={PATHS.rules}>Regras</PageLink>, escolha o que bloquear e em quais horários
        liberar. As regras chegam a todos os aparelhos ligados à conta: o app Android e a extensão do
        navegador, com este mesmo login.
      </p>
      <p>
        Para encerrar a conta, veja <PageLink path={PATHS.accountDeletion}>como excluir a conta</PageLink>.
      </p>
    </section>
  )
}
